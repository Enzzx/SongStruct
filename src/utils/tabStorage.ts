const DB_NAME = 'cordas-e-teoria-tabs';
const DB_VERSION = 1;
const STORE_NAME = 'songTabs';

export interface StoredSongTab {
  songId: string;
  fileName: string;
  bytes: ArrayBuffer;
  savedAt: string;
}

export interface LoadedSongTab {
  fileName: string;
  bytes: Uint8Array;
  savedAt: string;
}

function openTabsDatabase(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || typeof window.indexedDB === 'undefined') {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'songId' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveSongTab(
  songId: string,
  fileName: string,
  bytes: Uint8Array
): Promise<void> {
  const db = await openTabsDatabase();
  if (!db) return;

  const bufferCopy = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength
  ) as ArrayBuffer;

  const record: StoredSongTab = {
    songId,
    fileName,
    bytes: bufferCopy,
    savedAt: new Date().toISOString()
  };

  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function loadSongTab(songId: string): Promise<LoadedSongTab | null> {
  const db = await openTabsDatabase();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(songId);
      req.onsuccess = () => {
        const result = req.result as StoredSongTab | undefined;
        db.close();
        if (!result) {
          resolve(null);
          return;
        }
        resolve({
          fileName: result.fileName,
          bytes: new Uint8Array(result.bytes),
          savedAt: result.savedAt
        });
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export async function deleteSongTab(songId: string): Promise<void> {
  const db = await openTabsDatabase();
  if (!db) return;

  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(songId);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export async function listStoredSongTabIds(): Promise<string[]> {
  const db = await openTabsDatabase();
  if (!db) return [];

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAllKeys();
      req.onsuccess = () => {
        const keys = Array.isArray(req.result)
          ? req.result.filter((k): k is string => typeof k === 'string')
          : [];
        db.close();
        resolve(keys);
      };
      req.onerror = () => {
        db.close();
        resolve([]);
      };
    } catch {
      db.close();
      resolve([]);
    }
  });
}
