/**
 * @fluxby/database
 *
 * Universal database layer for Fluxby using SQLite WASM
 * Supports Web (OPFS), Tauri (FS), and Node (native FS) environments
 */

// Core types and interfaces
export * from './types.js';
export * from './storage-adapter.js';
export * from './database.js';
export * from './encryption.js';
export * from './schema.js';

// Environment detection
export * from './environment.js';
export * from './migrations/index.js';
export * from './migrations/runner.js';

// OPFS Settings Storage
export * from './opfs-settings.js';

// Factory function for creating database instance
export {
  createDatabase,
  resetDatabase,
  closeAndResetForReinit,
  getDatabaseInstance,
  getDbPromise,
  isDatabaseInstanceReady,
  type DatabaseConfig,
} from './factory.js';
export { isEncryptingDatabase } from './encrypted-indexeddb.js';
