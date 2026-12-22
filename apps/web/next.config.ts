import dotenv from "dotenv";
dotenv.config({ path: "../../.env" });
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    SOCKET_URL: process.env.SOCKET_URL,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    DATABASE_URL: process.env.DATABASE_URL,
    REDIS_PORT: process.env.REDIS_PORT,
    REDIS_PASSWORD: process.env.REDIS_PASSWORD,
    REDIS_HOST: process.env.REDIS_HOST,
    NODE_ENV: process.env.NODE_ENV,
  },
};

export default nextConfig;
