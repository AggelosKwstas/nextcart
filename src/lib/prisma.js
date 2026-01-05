import { PrismaClient } from "../generated/prisma/index.js";
import { PrismaNeon } from "@prisma/adapter-neon";

try {
  // @ts-ignore
  process.loadEnvFile(".env.local");
} catch (_e) {}

const connectionString = process.env.DATABASE_URL;
const adapter = new PrismaNeon({ connectionString });

const globalForPrisma = globalThis;
export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
