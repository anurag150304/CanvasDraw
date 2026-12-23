import { envSchema, EnvSchema } from "@repo/schemas";
import dotenv from "dotenv";
import path from "path";

dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), ".env") });
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });
dotenv.config({ path: path.resolve(process.cwd(), "../../.env") });

let cachedEnv: EnvSchema | null = null;
const loadEnv = (): EnvSchema => {
  if (cachedEnv) return cachedEnv;

  const parsedEnv = envSchema.safeParse(process.env);
  const { data, success, error } = parsedEnv;
  const nodeEnv = process.env.NODE_ENV || "development";

  if (nodeEnv == "development" && !success) {
    const errors = Object.keys(error.flatten().fieldErrors);
    console.error("Check & fix these ENVs: ", JSON.stringify(errors, null, 2));
    process.exit(1);
  }

  cachedEnv = data!;
  return cachedEnv;
};

export const env = loadEnv();
export default env;
