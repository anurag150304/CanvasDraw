import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "@repo/env-config";

interface JWTType extends JwtPayload {
  email: string;
}

export function generateToken(email: string) {
  try {
    const token = jwt.sign({ email }, env.NEXTAUTH_SECRET, { expiresIn: "7d" });
    return { token };
  } catch (err) {
    console.log((err as Error).message);
    return { err };
  }
}

export function validateToken(token: string, secretKey: string) {
  try {
    const decoded = jwt.verify(token, secretKey);
    return { decoded: decoded as JWTType };
  } catch (err) {
    console.log((err as Error).message);
    return { err };
  }
}
