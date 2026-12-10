import { drizzle } from "drizzle-orm/node-postgres";
import * as authSchema from "./schema";
import * as appSchema from "./app-schema";

export const db = drizzle(process.env.DATABASE_URL!, { schema: { ...authSchema, ...appSchema } });
