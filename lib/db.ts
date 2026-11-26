import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as relations from "@/lib/models/relations";
import * as schema from "@/lib/models/schema";

export const sql = postgres(process.env.DATABASE_URL!, { connection: { TimeZone: "Asia/Manila" } });

export const db = drizzle(sql, { schema: { ...schema, ...relations } });
