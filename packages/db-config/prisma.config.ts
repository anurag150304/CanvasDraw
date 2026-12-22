import { env } from "@repo/env-config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env.NODE_ENV == "production" ? env.PROD_DB_URL : env.LOCAL_DB_URL,
  },
});
