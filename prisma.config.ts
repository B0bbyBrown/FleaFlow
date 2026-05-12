import path from "node:path";
import dotenv from "dotenv";
import { defineConfig } from "prisma/config";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_URL!,
  },
  // @ts-expect-error — seed is supported by Prisma CLI but not yet in the TS type
  seed: {
    command: "npx tsx prisma/seed.ts",
  },
});
