import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { INITIAL_STORE_DATA } from "@/constants/kalatemu";
import type { StoreDatabase } from "@/types";

const DATA_DIR =
  process.env.VERCEL === "1"
    ? path.join(os.tmpdir(), "kalatemu-data")
    : path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

export async function readStore(): Promise<StoreDatabase> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    return JSON.parse(raw) as StoreDatabase;
  } catch {
    const seeded = structuredClone(INITIAL_STORE_DATA);
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(STORE_PATH, JSON.stringify(seeded, null, 2), "utf-8");
    } catch {
      /* read-only filesystem fallback */
    }
    return seeded;
  }
}

export async function writeStore(data: StoreDatabase): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}
