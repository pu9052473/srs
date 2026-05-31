import { Pool } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import * as schema from './schema';

const databaseUrl = process.env.DATABASE_URL || 'postgres://localhost/dummy_db_not_set';
const pool = new Pool({ connectionString: databaseUrl });

export const db = drizzle({ client: pool, schema });
export type DbClient = typeof db;
