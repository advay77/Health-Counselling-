import { defineConfig } from "drizzle-kit";

// Migrations use the session connection (port 5432), not the transaction pooler.
export default defineConfig({
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dialect: "postgresql",
  dbCredentials: { url: process.env.POSTGRES_URL_NON_POOLING ?? "" },
  strict: true,
});
