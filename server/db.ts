import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from '../shared/schema.js';

const { Pool } = pg;

export let pool: pg.Pool | undefined;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export let db: any;

if (process.env.DATABASE_URL) {
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
  db = drizzle(pool, { schema });
} else {
  console.warn('DATABASE_URL is not set. Database operations will fail.');
  db = new Proxy({}, {
    get(_, prop) {
      throw new Error(`Database operation "${String(prop)}" failed: DATABASE_URL is missing.`);
    }
  });
}
