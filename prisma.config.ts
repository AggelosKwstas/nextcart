import path from "node:path";
import { defineConfig } from "prisma/config";

try {
  // @ts-ignore - loadEnvFile is available in recent Node versions
  process.loadEnvFile(".env.local");
} catch (_e) {
  console.log(_e);
  // Ignore if file doesn't exist
}

export default defineConfig({
  schema: path.join(__dirname, "prisma/schema.prisma"),
  datasource: {
    url: process.env.DATABASE_URL,
  },
  migrate: {
    adapter: async () => {
      const { PrismaNeon } = await import("@prisma/adapter-neon");
      const { Pool } = await import("@neondatabase/serverless");
      const pool = new Pool({ connectionString: process.env.DATABASE_URL });
      return new PrismaNeon(pool);
    },
  },
});
