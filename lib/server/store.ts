/**
 * Data store for clients, quote requests, quotes, orders and activity.
 *
 * With DATABASE_URL set, everything is kept in Postgres as one JSON document.
 * Each request loads it, and a request that changes data holds a row lock
 * until it has saved, so two writes cannot overwrite each other. A failed
 * request saves nothing. This suits a small studio; move to one table per
 * record type when volume grows.
 *
 * Without DATABASE_URL, local development keeps demo data in memory.
 * Production refuses to run that way, so enquiries are never silently lost.
 */
import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";
import { Pool } from "pg";
import type { Client } from "@/types/auth";
import type { Quote } from "@/types/quote";
import type { Order } from "@/types/order";
import type { ActivityEntry } from "@/types/admin";
import { HttpError } from "./errors";
import { clients, quoteRequests, type StoredQuoteRequest } from "./seed";

type Store = {
  clients: Client[];
  quoteRequests: StoredQuoteRequest[];
  quotes: Quote[];
  orders: Order[];
  activity: ActivityEntry[];
};

const empty = (): Store => ({
  clients: [],
  quoteRequests: [],
  quotes: [],
  orders: [],
  activity: [],
});

// Pinned to globalThis to survive Next.js dev hot-reloads.
const g = globalThis as unknown as {
  __attlabMemory?: Store;
  __attlabPool?: Pool;
  __attlabReady?: Promise<unknown>;
};

const current = new AsyncLocalStorage<Store>();

function active(): Store {
  const store = current.getStore();
  if (!store) throw new Error("The data store was used outside withStore().");
  return store;
}

/** The data for the request being handled. Only valid inside withStore(). */
export const db: Store = {
  get clients() { return active().clients; },
  get quoteRequests() { return active().quoteRequests; },
  get quotes() { return active().quotes; },
  get orders() { return active().orders; },
  get activity() { return active().activity; },
};

function ready(pool: Pool): Promise<unknown> {
  g.__attlabReady ??= (async () => {
    await pool.query(
      "CREATE TABLE IF NOT EXISTS attlab_state (id int PRIMARY KEY, data jsonb NOT NULL)",
    );
    await pool.query(
      "INSERT INTO attlab_state (id, data) VALUES (1, $1) ON CONFLICT (id) DO NOTHING",
      [JSON.stringify(empty())],
    );
  })().catch((err) => {
    g.__attlabReady = undefined; // try again on the next request
    throw err;
  });
  return g.__attlabReady;
}

/** Runs `work` with the data loaded. With `write`, changes are saved. */
export async function withStore<T>(write: boolean, work: () => T | Promise<T>): Promise<T> {
  const url = process.env.DATABASE_URL;

  if (!url) {
    if (process.env.NODE_ENV === "production") {
      console.error("[store] DATABASE_URL is not set.");
      throw new HttpError(503, "STORAGE_UNAVAILABLE", "This service is temporarily unavailable. Please contact us directly.");
    }
    g.__attlabMemory ??= { ...empty(), ...structuredClone({ clients, quoteRequests }) };
    return current.run(g.__attlabMemory, work);
  }

  const pool = (g.__attlabPool ??= new Pool({ connectionString: url, max: 3 }));
  await ready(pool);

  const connection = await pool.connect();
  try {
    await connection.query("BEGIN");
    const { rows } = await connection.query(
      `SELECT data FROM attlab_state WHERE id = 1${write ? " FOR UPDATE" : ""}`,
    );
    const store: Store = { ...empty(), ...rows[0].data };
    const result = await current.run(store, work);
    if (write) {
      await connection.query("UPDATE attlab_state SET data = $1 WHERE id = 1", [
        JSON.stringify(store),
      ]);
    }
    await connection.query("COMMIT");
    return result;
  } catch (err) {
    await connection.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    connection.release();
  }
}

/** Unguessable id, e.g. quote_3f2b… */
export function newId(prefix: string): string {
  return `${prefix}_${randomUUID()}`;
}

export function nextNumber(prefix: string, existing: string[], year: number): string {
  const full = `${prefix}-${year}-`;
  const count = existing.filter((n) => n?.startsWith(full)).length;
  return `${full}${String(count + 1).padStart(4, "0")}`;
}
