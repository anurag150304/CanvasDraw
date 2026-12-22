import dotenv from "dotenv";
dotenv.config({ path: "../../.env" });
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    SOCKET_URL: process.env.SOCKET_URL,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
  },
};

export default nextConfig;
