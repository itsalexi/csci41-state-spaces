import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { onnotice: () => {} });

try {
  await sql.file("db/schema.sql");
  await sql.file("db/seed.sql");
  console.log("Database reset: schema and seed loaded.");
} finally {
  await sql.end();
}
