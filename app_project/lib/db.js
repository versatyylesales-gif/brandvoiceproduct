import postgres from "postgres";

// Singleton so we don't open a new pool on every serverless invocation.
const g = globalThis;

export const sql =
  g.__intake_sql ||
  postgres(process.env.DATABASE_URL, {
    ssl: "require",
    prepare: false, // required for transaction poolers (Supabase 6543 / pgbouncer)
    max: 1,
  });

if (!g.__intake_sql) g.__intake_sql = sql;
