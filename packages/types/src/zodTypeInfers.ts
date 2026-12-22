import { userSchema } from "@repo/schemas";
import * as z from "zod";

export type User = { id: string | number } & z.infer<typeof userSchema>;
