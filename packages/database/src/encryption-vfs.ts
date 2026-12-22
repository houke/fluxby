/**
 * Encryption VFS wrapper for wa-sqlite
 *
 * Note: This file uses `any` types and @ts-expect-error comments for wa-sqlite library
 * interop where TypeScript definitions are incomplete.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

// @ts-expect-error - FacadeVFS not exported in wa-sqlite type definitions
import { FacadeVFS } from '@journeyapps/wa-sqlite/src/FacadeVFS.js';
import * as VFS from '@journeyapps/wa-sqlite/src/sqlite-constants.js';

// wa-sqlite asks with the SQLite names, such as "xOpen" for jOpen().
const ASYNC_METHODS = new Set([
  'xOpen',
  'xClose',
  'xDelete',
  'xAccess',
  'xRead',
  'xWrite',
  'xTruncate',
  'xSync',
  'xFileSize',
  'xLock',
  'xUnlock',
  'xCheckReservedLock',
]);

export class EncryptionVFS extends FacadeVFS {
  private baseVFS: any;
  private masterKeyRaw: Uint8Array;
  private key: CryptoKey | null = null;
  private pageSize: number = 4096;
  private tailSize: number = 28; // 12 (IV) + 16 (Tag)
  private blockSize: number;

  // SQLite can keep the database and journal open at the same time.
  private legacyChecked = new Set<number>();

  // OPFS jFileSize closes the current writable stream. Keep successful stats
  // within the SQLite lock epoch, and extend them only after successful writes.
  // This avoids copying the growing journal on every new partial page append.
  private physicalSizes = new Map<number, number>();

  // Simple one-page cache to handle small reads (header, etc.)
  private cache: {
    pFile: number;
    pageIndex: number;
    data: Uint8Array;
    isDirty: boolean;
  } | null = null;

  constructor(
    name: string,
    module: any,
    baseVFS: any,
    masterKeyRaw: Uint8Array
  ) {
    super(name, module);
    this.baseVFS = baseVFS;
    this.masterKeyRaw = masterKeyRaw;
    this.blockSize = this.pageSize + this.tailSize;
  }

  async initialize(): Promise<void> {
    this.key = await crypto.subtle.importKey(
      'raw' as any,
      this.masterKeyRaw as any,
      { name: 'AES-GCM', length: 256 } as any,
      false,
      ['encrypt', 'decrypt']
    );
  }

  /**
   * Tell wa-sqlite which methods of THIS class return promises. The answer
   * must not come from the wrapped VFS: IndexedDB writes synchronously, while
   * encrypting is always asynchronous. A wrong answer makes SQLite use a
   * promise as a result code, or call `.then()` on a number.
   */
  hasAsyncMethod(methodName: string): boolean {
    return ASYNC_METHODS.has(methodName);
  }

  /**
   * FacadeVFS methods
   */

  // Delegate every VFS method whose async-ness comes from the wrapped VFS.
  // FacadeVFS supplies synchronous fallback implementations for methods that
  // the encryption wrapper does not otherwise override. If the wrapped VFS
  // reports one of those methods as async but the fallback is left in place,
  // wa-sqlite's Asyncify calls `.then()` on the fallback's numeric result.
  async jDelete(filename: string, syncDir: number): Promise<number> {
    return this.baseVFS.jDelete(filename, syncDir);
  }

  async jAccess(
    filename: string,
    flags: number,
    pResOut: DataView
  ): Promise<number> {
    return this.baseVFS.jAccess(filename, flags, pResOut);
  }

  jFullPathname(filename: string, zOut: Uint8Array): number {
    return this.baseVFS.jFullPathname(filename, zOut);
  }

  jGetLastError(zBuf: Uint8Array): number {
    return this.baseVFS.jGetLastError(zBuf);
  }

  async jOpen(
    filename: string | null,
    pFile: number,
    flags: number,
    pOutFlags: DataView
  ): Promise<number> {
    const result = await this.baseVFS.jOpen(filename, pFile, flags, pOutFlags);

    // A recycled file handle must be checked against its newly opened file.
    if (result === VFS.SQLITE_OK) {
      this.legacyChecked.delete(pFile);
      this.physicalSizes.delete(pFile);
      if (this.cache?.pFile === pFile) this.cache = null;
    }

    return result;
  }

  async jClose(pFile: number): Promise<number> {
    if (this.cache?.pFile === pFile) this.cache = null;
    this.legacyChecked.delete(pFile);
    this.physicalSizes.delete(pFile);
    return this.baseVFS.jClose(pFile);
  }

  /**
   * Check if database is unencrypted on first read.
   * Throws to abort the open; caller (jRead) returns SQLITE_IOERR_READ so
   * SQLite surfaces a clean error rather than silently reading garbage.
   */
  private async checkIfLegacy(pFile: number): Promise<void> {
    if (this.legacyChecked.has(pFile)) return;
    this.legacyChecked.add(pFile);

    // Read first 16 bytes to check SQLite header
    const header = new Uint8Array(16);
    const rc = await this.baseVFS.jRead(pFile, header, 0);

    if (rc === VFS.SQLITE_OK && this.isUnencryptedSQLite(header)) {
      throw new Error(
        'SECURITY ERROR: Unencrypted database detected on encrypted VFS. ' +
          'Data migration may have failed.'
      );
    }
  }

  async jRead(
    pFile: number,
    pData: Uint8Array,
    iOffset: number
  ): Promise<number> {
    try {
      // Check for legacy unencrypted database on first read
      // This will throw if unencrypted data is detected
      await this.checkIfLegacy(pFile);

      let bytesRead = 0;
      let currentOffset = iOffset;
      let remaining = pData.length;

      while (remaining > 0) {
        const pageIndex = Math.floor(currentOffset / this.pageSize);
        const offsetInPage = currentOffset % this.pageSize;
        const count = Math.min(remaining, this.pageSize - offsetInPage);

        const pageData = await this.getOrFetchPage(pFile, pageIndex);
        if (!pageData) {
          // End of file. SQLite requires zeros in the part that was not read;
          // leaving old memory there can corrupt the database.
          pData.fill(0, bytesRead);
          return VFS.SQLITE_IOERR_SHORT_READ;
        }

        pData.set(
          pageData.subarray(offsetInPage, offsetInPage + count),
          bytesRead
        );

        bytesRead += count;
        currentOffset += count;
        remaining -= count;
      }

      return VFS.SQLITE_OK;
    } catch (err) {
      console.error('EncryptionVFS jRead error:', err);
      return VFS.SQLITE_IOERR_READ;
    }
  }

  async jWrite(
    pFile: number,
    pData: Uint8Array,
    iOffset: number
  ): Promise<number> {
    try {
      let bytesWritten = 0;
      let currentOffset = iOffset;
      let remaining = pData.length;

      while (remaining > 0) {
        const pageIndex = Math.floor(currentOffset / this.pageSize);
        const offsetInPage = currentOffset % this.pageSize;
        const count = Math.min(remaining, this.pageSize - offsetInPage);

        let pageData: Uint8Array;
        if (count === this.pageSize) {
          // Copy before the asynchronous write: SQLite/callers can reuse the
          // source buffer, while the cache must match the encrypted bytes.
          pageData = pData.slice(bytesWritten, bytesWritten + this.pageSize);
        } else {
          // Partial page write - need to read existing page first
          const existing = await this.getOrFetchPage(pFile, pageIndex);
          pageData = existing
            ? new Uint8Array(existing)
            : new Uint8Array(this.pageSize);
          pageData.set(
            pData.subarray(bytesWritten, bytesWritten + count),
            offsetInPage
          );
        }

        await this.writeEncryptedPage(pFile, pageIndex, pageData);

        // The successfully written page is already known plaintext. Retain it
        // in the existing single-page cache so a following partial write does
        // not close/read the OPFS writable stream to fetch those same bytes.
        this.cache = { pFile, pageIndex, data: pageData, isDirty: false };

        bytesWritten += count;
        currentOffset += count;
        remaining -= count;
      }

      return VFS.SQLITE_OK;
    } catch (err) {
      console.error('EncryptionVFS jWrite error:', err);
      return VFS.SQLITE_IOERR_WRITE;
    }
  }

  async jTruncate(pFile: number, size: number): Promise<number> {
    const physicalSize = Math.ceil(size / this.pageSize) * this.blockSize;
    if (this.cache?.pFile === pFile) this.cache = null;
    const result = await this.baseVFS.jTruncate(pFile, physicalSize);
    if (result === VFS.SQLITE_OK) {
      this.physicalSizes.set(pFile, physicalSize);
    } else {
      this.physicalSizes.delete(pFile);
    }
    return result;
  }

  async jFileSize(pFile: number, pSize: DataView): Promise<number> {
    const result = await this.physicalFileSize(pFile, pSize);

    if (result === VFS.SQLITE_OK) {
      const physicalSize = Number(pSize.getBigInt64(0, true));
      const logicalSize =
        Math.floor(physicalSize / this.blockSize) * this.pageSize;
      pSize.setBigInt64(0, BigInt(logicalSize), true);
    }
    return result;
  }

  // Delegate other methods to baseVFS
  // IMPORTANT: These methods must handle the async/sync mismatch properly.
  // If baseVFS returns a Promise, we must return a Promise. If it returns a number, we return a number.
  // Using Promise.resolve() ensures we always return a Promise when the baseVFS might be async,
  // which prevents "foo().then is not a function" errors in wa-sqlite's Asyncify.
  async jSync(pFile: number, flags: number): Promise<number> {
    return Promise.resolve(this.baseVFS.jSync(pFile, flags));
  }
  async jLock(pFile: number, lockType: number): Promise<number> {
    const result = await Promise.resolve(this.baseVFS.jLock(pFile, lockType));
    if (result === VFS.SQLITE_OK && lockType === VFS.SQLITE_LOCK_SHARED) {
      // Another tab may have written the database and its journal while the
      // previous lock was released. The base VFS refreshes its Blob here too.
      this.physicalSizes.clear();
      this.cache = null;
    }
    return result;
  }
  async jUnlock(pFile: number, lockType: number): Promise<number> {
    const result = await Promise.resolve(this.baseVFS.jUnlock(pFile, lockType));
    if (result === VFS.SQLITE_OK && lockType === VFS.SQLITE_LOCK_NONE) {
      this.physicalSizes.clear();
      this.cache = null;
    }
    return result;
  }
  async jCheckReservedLock(pFile: number, pResOut: DataView): Promise<number> {
    return Promise.resolve(this.baseVFS.jCheckReservedLock(pFile, pResOut));
  }
  // FileControl is synchronous in both underlying VFS implementations
  // (OPFSAnyContextVFS and IDBBatchAtomicVFS), so keep it sync here to
  // avoid "xFileControl unexpectedly returned a Promise" Asyncify errors.
  jFileControl(
    pFile: number,
    op: number,
    pArg: DataView
  ): number | Promise<number> {
    if (op === VFS.SQLITE_FCNTL_ROLLBACK_ATOMIC_WRITE) {
      // The wrapped VFS restores the previous pages and file size.
      this.physicalSizes.delete(pFile);
      if (this.cache?.pFile === pFile) this.cache = null;
      // Encrypting can fail before the first page reaches IndexedDB. Its VFS
      // has nothing to restore then, and would lose its file metadata.
      if (this.baseVFS.mapIdToFile?.get(pFile)?.rollback === null) {
        return VFS.SQLITE_OK;
      }
    }
    return this.baseVFS.jFileControl(pFile, op, pArg);
  }
  jSectorSize(pFile: number): number {
    return this.baseVFS.jSectorSize(pFile);
  }
  jDeviceCharacteristics(pFile: number): number {
    return this.baseVFS.jDeviceCharacteristics(pFile);
  }

  /**
   * Internal helpers
   */

  private async physicalFileSize(
    pFile: number,
    pSize: DataView
  ): Promise<number> {
    const cachedSize = this.physicalSizes.get(pFile);
    if (cachedSize !== undefined) {
      pSize.setBigInt64(0, BigInt(cachedSize), true);
      return VFS.SQLITE_OK;
    }
    const result = await this.baseVFS.jFileSize(pFile, pSize);
    if (result === VFS.SQLITE_OK) {
      this.physicalSizes.set(pFile, Number(pSize.getBigInt64(0, true)));
    }
    return result;
  }

  private async getOrFetchPage(
    pFile: number,
    pageIndex: number
  ): Promise<Uint8Array | null> {
    if (this.cache?.pFile === pFile && this.cache.pageIndex === pageIndex) {
      return this.cache.data;
    }

    const physicalOffset = pageIndex * this.blockSize;
    const encryptedBlock = new Uint8Array(this.blockSize);

    // Check file size first
    const pSize = new DataView(new ArrayBuffer(8));
    const sizeResult = await this.physicalFileSize(pFile, pSize);
    if (sizeResult !== VFS.SQLITE_OK) {
      throw new Error(`Physical file size failed with code ${sizeResult}`);
    }
    const actualSize = Number(pSize.getBigInt64(0, true));

    if (physicalOffset >= actualSize) {
      return null;
    }

    const rc = await this.baseVFS.jRead(pFile, encryptedBlock, physicalOffset);
    // An incomplete last block lies past the logical end of the file.
    if (rc === VFS.SQLITE_IOERR_SHORT_READ) return null;
    // Any other failure must not look like the end of the file: a partial
    // write would then replace the unread rest of the page with zeros.
    if (rc !== VFS.SQLITE_OK) {
      throw new Error(`Physical read failed with code ${rc}`);
    }

    const decrypted = await this.decryptPage(encryptedBlock);
    this.cache = { pFile, pageIndex, data: decrypted, isDirty: false };
    return decrypted;
  }

  /**
   * Check if data looks like an unencrypted SQLite database.
   * SQLite databases start with "SQLite format 3\0" (16 bytes).
   */
  private isUnencryptedSQLite(data: Uint8Array): boolean {
    const header = 'SQLite format 3\0';
    if (data.length < header.length) return false;
    for (let i = 0; i < header.length; i++) {
      if (data[i] !== header.charCodeAt(i)) return false;
    }
    return true;
  }

  private async decryptPage(block: Uint8Array): Promise<Uint8Array> {
    if (!this.key) throw new Error('VFS not initialized');

    // checkIfLegacy() in jRead already detects unencrypted databases before
    // decryptPage is called for page 0. If SQLite magic bytes reach here anyway,
    // throw rather than silently returning raw data — returning garbage to SQLite
    // would trigger "sqlite3_open_v2" in getSingleton → reload → infinite loop.
    if (this.isUnencryptedSQLite(block)) {
      throw new Error(
        'EncryptionVFS: Unencrypted SQLite data in decryptPage — checkIfLegacy should have caught this.'
      );
    }

    const iv = block.subarray(this.pageSize, this.pageSize + 12);
    const tag = block.subarray(this.pageSize + 12, this.pageSize + 28);
    const dataAndTag = new Uint8Array(this.pageSize + 16);
    dataAndTag.set(block.subarray(0, this.pageSize));
    dataAndTag.set(tag, this.pageSize);

    try {
      const plaintext = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv } as any,
        this.key as any,
        dataAndTag as any
      );
      return new Uint8Array(plaintext);
    } catch (err) {
      // AES-GCM authentication failure — wrong password or corrupted database block.
      // Do NOT silently return raw ciphertext: SQLite would choke on garbage,
      // produce a "sqlite3_open_v2" error, and getSingleton would reload the page
      // indefinitely (the OPFS file survives every reload, so the loop never breaks).
      throw new Error(
        `EncryptionVFS: Decryption failed — wrong password or corrupted database. ` +
          `(${err instanceof Error ? err.message : String(err)})`
      );
    }
  }

  private async writeEncryptedPage(
    pFile: number,
    pageIndex: number,
    plaintext: Uint8Array
  ): Promise<void> {
    if (!this.key) throw new Error('VFS not initialized');

    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv } as any,
      this.key as any,
      plaintext as any
    );

    // encrypted is ArrayBuffer containing Ciphertext + 16-byte Tag
    const encryptedBytes = new Uint8Array(encrypted);
    const block = new Uint8Array(this.blockSize);
    block.set(encryptedBytes.subarray(0, this.pageSize)); // Ciphertext
    block.set(iv, this.pageSize); // IV
    block.set(
      encryptedBytes.subarray(this.pageSize, this.pageSize + 16),
      this.pageSize + 12
    ); // Tag

    const physicalOffset = pageIndex * this.blockSize;
    const rc = await this.baseVFS.jWrite(pFile, block, physicalOffset);
    if (rc !== VFS.SQLITE_OK) {
      throw new Error(`Physical write failed with code ${rc}`);
    }
    const knownSize = this.physicalSizes.get(pFile);
    if (knownSize !== undefined) {
      this.physicalSizes.set(
        pFile,
        Math.max(knownSize, physicalOffset + this.blockSize)
      );
    }
  }
}
