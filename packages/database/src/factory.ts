/**
 * Database factory
 * Creates appropriate database instance based on environment
 */

import { Database, type DatabaseOptions } from './database.js';
import type { StorageAdapterConfig, RuntimeEnvironment } from './types.js';
import { isEncryptingDatabase } from './encrypted-indexeddb.js';
import { detectEnvironment } from './environment.js';
import { dbLog } from './logger.js';

export interface DatabaseConfig {
  /** Database file path/name */
  dbPath?: string;
  /** Force a specific environment */
  environment?: RuntimeEnvironment;
  /** Enable encryption */
  encrypted?: boolean;
  /** Encryption key (32 bytes) */
  encryptionKey?: Uint8Array;
  /** Enable WAL mode */
  walMode?: boolean;
  /** Auto-migrate schema */
  autoMigrate?: boolean;
}

const DEFAULT_DB_PATH = 'fluxby.db';

// Module-level singleton to prevent double initialization (React StrictMode)
let dbInstance: Database | null = null;
let dbPromise: Promise<Database> | null = null;

/**
 * Check if database singleton exists and is ready
 */
export function isDatabaseInstanceReady(): boolean {
  return dbInstance !== null;
}

/**
 * Force clear all database singletons
 * @param full - If true, also reset the WASM module for clean VFS state (use when encryption key changes)
 */
export function resetDatabase(full = false): void {
  dbLog('[DB Factory] Resetting singletons', { full });
  dbInstance = null;
  dbPromise = null;
  dbPromiseCreatedAt = null;
  Database.resetSingletons(full);
}

/**
 * Close the current database handle and reset factory singletons without
 * resetting the WASM module. Use this for same-session re-initialization
 * (e.g. when encryption is enabled after the DB was first opened without a key)
 * to avoid Asyncify state corruption that occurs when reloading the WASM module
 * mid-session.
 */
export async function closeAndResetForReinit(): Promise<void> {
  dbLog('[DB Factory] Closing handle for reinit (keeping WASM module)');
  await Database.closeHandleForReinit();
  dbInstance = null;
  dbPromise = null;
  dbPromiseCreatedAt = null;
}

/**
 * Get the existing database instance (if any)
 * Returns null if not yet created
 */
export function getDatabaseInstance(): Database | null {
  return dbInstance;
}

/**
 * Get the initialization promise (if in progress)
 * Returns null if no initialization has started
 */
export function getDbPromise(): Promise<Database> | null {
  return dbPromise;
}

// Timeout for database initialization (prevents infinite hangs)
const INIT_TIMEOUT_MS = 90000;

// Track when promise was created to detect stale promises
let dbPromiseCreatedAt: number | null = null;
const STALE_PROMISE_MS = 60000; // Consider promise stale after 60s

/**
 * Check if the current promise is stale (created too long ago)
 */
function isPromiseStale(): boolean {
  if (!dbPromiseCreatedAt) return false;
  return Date.now() - dbPromiseCreatedAt > STALE_PROMISE_MS;
}

/**
 * Create a database instance for the current environment
 * Uses singleton pattern to handle React StrictMode double initialization
 */
export async function createDatabase(
  config: DatabaseConfig = {}
): Promise<Database> {
  // Return existing instance immediately if available
  if (dbInstance) {
    dbLog('[DB Factory] Returning cached instance');
    return dbInstance;
  }

  // If initialization is already in progress, wait for it WITH TIMEOUT
  if (dbPromise) {
    // Check if promise is stale (stuck from previous failed attempt)
    if (isPromiseStale() && !isEncryptingDatabase()) {
      dbLog('[DB Factory] Detected stale promise, resetting');
      resetDatabase(true);
    } else if (typeof dbPromise.then !== 'function') {
      // Defensive check - ensure it's actually a Promise
      dbLog('[DB Factory] Invalid promise detected, resetting');
      dbPromise = null;
      dbPromiseCreatedAt = null;
    } else {
      dbLog('[DB Factory] Waiting for existing init promise');

      // Add timeout to prevent infinite wait if the promise is stuck
      let timeoutId: ReturnType<typeof setTimeout> | undefined;
      const timeoutPromise = new Promise<never>((_, reject) => {
        const startTimer = () => {
          timeoutId = setTimeout(() => {
            if (isEncryptingDatabase()) {
              startTimer();
              return;
            }
            reject(
              new Error(
                `Database initialization timed out after ${INIT_TIMEOUT_MS / 1000}s while waiting for existing promise`
              )
            );
          }, INIT_TIMEOUT_MS);
        };
        startTimer();
      });

      try {
        return await Promise.race([dbPromise, timeoutPromise]);
      } catch (error) {
        // If timeout or error, DON'T reset the database factory if it was just a waiting timeout.
        // The original initialization (which we were waiting for) might still be healthy and running.
        // We only reset if the error indicates a fatal failure (not a timeout).
        const isTimeout =
          error instanceof Error && error.message.includes('timed out');
        console.error(
          `[DB Factory] Waiting for existing promise failed (isTimeout: ${isTimeout}):`,
          error
        );

        if (!isTimeout) {
          // Only reset on REAL failures, not timeouts
          resetDatabase(true);
        }
        throw error;
      } finally {
        clearTimeout(timeoutId);
      }
    }
  }

  // Start initialization - set promise FIRST before any async work
  dbLog('[DB Factory] Starting new initialization');

  // Wrap internal init with timeout
  const internalPromise = createDatabaseInternal(config);
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    const startTimer = () => {
      timeoutId = setTimeout(() => {
        // The one-time encryption of a large database is allowed to finish.
        if (isEncryptingDatabase()) {
          startTimer();
          return;
        }
        reject(
          new Error(
            `Database initialization timed out after ${INIT_TIMEOUT_MS / 1000}s`
          )
        );
      }, INIT_TIMEOUT_MS);
    };
    startTimer();
  });

  dbPromise = Promise.race([internalPromise, timeoutPromise]);
  dbPromiseCreatedAt = Date.now();

  try {
    dbInstance = await dbPromise;
    dbLog('[DB Factory] Initialization complete');
    return dbInstance;
  } catch (error) {
    // Reset on failure to allow retry - force full reset to clear potentially corrupted WASM state
    console.error('[DB Factory] Initialization failed:', error);
    resetDatabase(true);
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Internal function that actually creates the database
 */
async function createDatabaseInternal(
  config: DatabaseConfig = {}
): Promise<Database> {
  const environment = config.environment ?? detectEnvironment();
  const dbPath = config.dbPath ?? DEFAULT_DB_PATH;

  const adapterConfig: StorageAdapterConfig = {
    dbPath,
    encrypted: config.encrypted,
    encryptionKey: config.encryptionKey,
  };

  let adapter;

  switch (environment) {
    case 'tauri': {
      const { TauriStorageAdapter } = await import('./adapters/tauri.js');
      adapter = new TauriStorageAdapter(adapterConfig);
      break;
    }
    case 'node': {
      const { NodeStorageAdapter } = await import('./adapters/node.js');
      adapter = new NodeStorageAdapter(adapterConfig);
      break;
    }
    case 'web':
    default: {
      const { OPFSStorageAdapter } = await import('./adapters/web.js');
      adapter = new OPFSStorageAdapter(adapterConfig);
      break;
    }
  }

  const options: DatabaseOptions = {
    adapter,
    dbPath,
    walMode: config.walMode ?? true,
    autoMigrate: config.autoMigrate ?? true,
  };

  // Use static singleton method for thread-safe initialization
  // This handles React StrictMode double-invoke at the WASM level
  return Database.getSingleton(options);
}
