import fs from "fs";
import path from "path";
import type { StoreData } from "./types";
import { createSeedData } from "./seed-data";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");
const TEMP_PATH = path.join(DATA_DIR, "store.tmp.json");

declare global {
  var __steelKingStoreCache: StoreData | undefined;
  var __steelKingStoreMtime: number | undefined;
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function writeStoreAtomic(data: StoreData) {
  ensureDataDir();
  data.updatedAt = new Date().toISOString();
  const payload = JSON.stringify(data, null, 2);
  fs.writeFileSync(TEMP_PATH, payload, "utf-8");
  fs.renameSync(TEMP_PATH, STORE_PATH);
  const stat = fs.statSync(STORE_PATH);
  globalThis.__steelKingStoreCache = data;
  globalThis.__steelKingStoreMtime = stat.mtimeMs;
}

export function readStore(): StoreData {
  ensureDataDir();
  if (!fs.existsSync(STORE_PATH)) {
    const seeded = createSeedData();
    writeStoreAtomic(seeded);
    return seeded;
  }

  try {
    const stat = fs.statSync(STORE_PATH);
    if (
      globalThis.__steelKingStoreCache &&
      globalThis.__steelKingStoreMtime === stat.mtimeMs
    ) {
      return globalThis.__steelKingStoreCache;
    }
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as StoreData;
    globalThis.__steelKingStoreCache = parsed;
    globalThis.__steelKingStoreMtime = stat.mtimeMs;
    return parsed;
  } catch {
    const seeded = createSeedData();
    writeStoreAtomic(seeded);
    return seeded;
  }
}

export function updateStore(mutator: (data: StoreData) => StoreData | void): StoreData {
  const current = structuredClone(readStore());
  const maybeNext = mutator(current);
  const next = maybeNext || current;
  writeStoreAtomic(next);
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

