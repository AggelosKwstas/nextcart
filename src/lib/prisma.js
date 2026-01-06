import { PrismaClient } from "@/generated/prisma/index.js";
import { PrismaNeon } from "@prisma/adapter-neon";

try {
  process.loadEnvFile(".env.local");
} catch {}

const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaNeon({ connectionString });

// Toggle Prisma query logging via PRISMA_LOG=true in .env.local
const enableLogging = process.env.PRISMA_LOG === "true";

function getPrismaLogConfig() {
  if (enableLogging) {
    return ["query", "info", "warn", "error"];
  }
  return process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"];
}

const globalForPrisma = globalThis;
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: getPrismaLogConfig(),
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
