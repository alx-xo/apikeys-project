import { openDB, type IDBPDatabase } from "idb";
import type { ApiKey } from "../types/apiKey";

const DB_NAME = "zombo";
const STORE_NAME = "apiKeys";
const DB_VERSION = 1;

let dbInstance: IDBPDatabase | null = null;

async function getDB() {
  if (dbInstance) {
    return dbInstance;
  }

  dbInstance = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt");
      }
    },
  });

  return dbInstance;
}

export async function getAllApiKey(): Promise<ApiKey[]> {
  const db = await getDB();
  const apiKeys = await db.getAll(STORE_NAME);

  // Sort by createdAt descending (newest first)
  return apiKeys.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function createApiKey(apiKey: ApiKey): Promise<ApiKey> {
  const db = await getDB();
  await db.add(STORE_NAME, apiKey);
  return apiKey;
}

export async function deleteApiKey(id: string): Promise<void> {
  const db = await getDB();
  await db.delete(STORE_NAME, id);
}
