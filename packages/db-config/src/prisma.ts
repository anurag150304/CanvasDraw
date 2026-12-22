import { env } from "@repo/env-config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/client/client.js";

const adapter = new PrismaPg({
  connectionString:
    env.NODE_ENV === "production" ? env.PROD_DB_URL : env.LOCAL_DB_URL,
});
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient({ adapter });
if (env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
