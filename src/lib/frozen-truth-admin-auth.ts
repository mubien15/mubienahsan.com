import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const COOKIE = "ft_admin_v1";
export const PATH = "/admin/frozen-truth";
export const SESSION_AGE = 2 * 60 * 60;
const key = () => {
  const value = process.env.FROZEN_TRUTH_ADMIN_PASSWORD;
  return value && value.length >= 24 ? value : null;
};
export function configured() { return Boolean(key()); }
export function equal(a: string, b: string) {
  return timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
}
export function validPassword(value: string) {
  const password = key();
  return !!password && value.length <= 512 && equal(value, password);
}
export function seal(purpose: string, value: string, maxAge: number) {
  const password = key();
  if (!password) throw new Error("Dashboard not configured");
  const body = Buffer.from(JSON.stringify({ value, expires: Date.now() + maxAge * 1000 })).toString("base64url");
  const signature = createHmac("sha256", password).update(purpose + ":" + body).digest("base64url");
  return body + "." + signature;
}
export function unseal(purpose: string, token: string | undefined): string | null {
  const password = key();
  if (!password || !token || token.length > 4096) return null;
  const pieces = token.split(".");
  if (pieces.length !== 2) return null;
  const [body, sig] = pieces;
  const expected = createHmac("sha256", password).update(purpose + ":" + body).digest("base64url");
  if (!equal(sig, expected)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    return typeof decoded.value === "string" && typeof decoded.expires === "number" && decoded.expires > Date.now() ? decoded.value : null;
  } catch { return null; }
}
export function newSession() { return seal("session", randomBytes(32).toString("hex"), SESSION_AGE); }
