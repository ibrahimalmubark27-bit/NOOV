import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

/**
 * Lazy pool so `next build` and Vercel's analysis don't blow up when
 * DATABASE_URL isn't set yet. We only throw on the first real query.
 */
let pool: Pool | null = null;
let dbClient: ReturnType<typeof drizzle> | null = null;

function getDb() {
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL is not configured. Add it to your environment (or Vercel Environment Variables) to enable saved pieces and the newsletter.",
    );
  }
  if (!pool) {
    const globalForDb = globalThis as typeof globalThis & {
      __noovPool?: Pool;
    };
    pool =
      globalForDb.__noovPool ??
      new Pool({ connectionString: databaseUrl });
    if (process.env.NODE_ENV !== "production") {
      globalForDb.__noovPool = pool;
    }
    dbClient = drizzle(pool);
  }
  return dbClient!;
}

/**
 * Backwards-compatible named export: existing imports `import { db } from "@/db"`
 * still work. The proxy resolves the real drizzle client lazily on first access,
 * so simply importing the module (as Next does during the build) never throws.
 */
export const db = new Proxy(
  {},
  {
    get(_target, prop, receiver) {
      return Reflect.get(getDb(), prop, receiver);
    },
  },
) as ReturnType<typeof drizzle>;

export { pool };
