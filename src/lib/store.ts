import { promises as fs } from "fs";
import path from "path";
import { INITIAL_STORE_DATA } from "@/constants/kalatemu";
import type { StoreDatabase } from "@/types";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

export async function readStore(): Promise<StoreDatabase> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    return JSON.parse(raw) as StoreDatabase;
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(INITIAL_STORE_DATA, null, 2), "utf-8");
    return structuredClone(INITIAL_STORE_DATA);
  }
}

export async function writeStore(data: StoreDatabase): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}
