import fs from "fs";
import path from "path";
import type { StoreData } from "./types";
import { createSeedData } from "./seed-data";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(process.cwd(), "data", "store.json");
const TEMP_PATH = path.join(process.cwd(), "data", "store.tmp.json");

declare global {
  var __steelKingStoreCache: StoreData | undefined;
  var __steelKingStoreMtime: number | undefined;
  var __steelKingFsDisabled: boolean | undefined;
}

function isFsAvailable(): boolean {
  if (globalThis.__steelKingFsDisabled) return false;
  try {
    return (
      typeof process !== "undefined" &&
      typeof process.cwd === "function" &&
      typeof fs?.existsSync === "function" &&
      typeof fs?.mkdirSync === "function" &&
      typeof fs?.writeFileSync === "function"
    );
  } catch {
    globalThis.__steelKingFsDisabled = true;
    return false;
  }
}

function tryWriteStoreAtomic(data: StoreData): boolean {
  if (!isFsAvailable()) return false;
  try {
    if (!fs.existsSync(/*turbopackIgnore: true*/ DATA_DIR)) {
      fs.mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
    }
    const payload = JSON.stringify(data, null, 2);
    fs.writeFileSync(/*turbopackIgnore: true*/ TEMP_PATH, payload, "utf-8");
    fs.renameSync(/*turbopackIgnore: true*/ TEMP_PATH, /*turbopackIgnore: true*/ STORE_PATH);
    const stat = fs.statSync(/*turbopackIgnore: true*/ STORE_PATH);
    globalThis.__steelKingStoreMtime = stat.mtimeMs;
    return true;
  } catch {
    // Read-only or serverless runtime (e.g. Cloudflare Workers): stay in-memory.
    globalThis.__steelKingFsDisabled = true;
    return false;
  }
}

export function readStore(): StoreData {
  if (isFsAvailable()) {
    try {
      if (fs.existsSync(/*turbopackIgnore: true*/ STORE_PATH)) {
        const stat = fs.statSync(/*turbopackIgnore: true*/ STORE_PATH);
        if (
          globalThis.__steelKingStoreCache &&
          globalThis.__steelKingStoreMtime === stat.mtimeMs
        ) {
          return globalThis.__steelKingStoreCache;
        }
        const raw = fs.readFileSync(/*turbopackIgnore: true*/ STORE_PATH, "utf-8");
        const parsed = JSON.parse(raw) as StoreData;
        globalThis.__steelKingStoreCache = parsed;
        globalThis.__steelKingStoreMtime = stat.mtimeMs;
        return parsed;
      }
    } catch {
      globalThis.__steelKingFsDisabled = true;
    }
  }

  if (globalThis.__steelKingStoreCache) {
    return globalThis.__steelKingStoreCache;
  }

  const seeded = createSeedData();
  globalThis.__steelKingStoreCache = seeded;
  tryWriteStoreAtomic(seeded);
  return seeded;
}

export function updateStore(mutator: (data: StoreData) => StoreData | void): StoreData {
  const current = JSON.parse(JSON.stringify(readStore())) as StoreData;
  const maybeNext = mutator(current);
  const next = maybeNext || current;
  next.updatedAt = new Date().toISOString();
  globalThis.__steelKingStoreCache = next;
  tryWriteStoreAtomic(next);
  return next;
}

export function getPublicStoreData() {
  const store = readStore();
  return {
    company: store.company,
    seo: store.seo,
    hero: store.hero,
    tabs: [...store.tabs].sort((a, b) => a.order - b.order),
    categories: [...store.categories].sort((a, b) => a.order - b.order),
    products: store.products,
    pages: store.pages.filter((p) => p.published),
    faqs: [...store.faqs].sort((a, b) => a.order - b.order),
  };
}
