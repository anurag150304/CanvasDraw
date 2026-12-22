import { z } from "zod";

export const envSchema = z
    .object({
        NODE_ENV: z.enum(["development", "production", "test"]),

        SOCKET_URL: z.url(),
        SOCKET_PORT: z.coerce.number().default(3000),
        SOCKET_ACCEPT_METHODS: z
            .string()
            .transform((val) =>
                val.split(",").map((method) => method.trim().toUpperCase()),
            )
            .default(["POST", "GET", "PUT", "DELETE"]),

        NEXTAUTH_URL: z.url(),
        NEXTAUTH_SECRET: z.string(),

        REDIS_PORT: z.coerce.number(),
        REDIS_PASSWORD: z.string(),
        REDIS_HOST: z.string(),

        LOCAL_DB_URL: z.url().optional(),
        PROD_DB_URL: z.url().optional(),
    })
    .superRefine((env, ctx) => {
        if (env.NODE_ENV === "development" && !env.LOCAL_DB_URL) {
            ctx.addIssue({
                code: "custom",
                path: ["LOCAL_DB_URL"],
                message: "LOCAL_DB_URL is required in development",
            });
        }

        if (env.NODE_ENV === "production" && !env.PROD_DB_URL) {
            ctx.addIssue({
                code: "custom",
                path: ["PROD_DB_URL"],
                message: "PROD_DB_URL is required in production",
            });
        }
    });

export type EnvSchema = z.infer<typeof envSchema>;
