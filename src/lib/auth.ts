// Вход в админку: один пароль из ADMIN_PASSWORD и подписанная cookie.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "nocturne_admin";
const LIFETIME_SECONDS = 60 * 60 * 24 * 7;

export function isAuthConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.SESSION_SECRET);
}

function sign(value: string): string {
  return createHmac("sha256", process.env.SESSION_SECRET ?? "")
    .update(value)
    .digest("base64url");
}

function equal(a: string, b: string): boolean {
  // Сравниваем хэши, чтобы длины совпадали и время ответа не выдавало пароль.
  const hash = (text: string) => createHash("sha256").update(text).digest();
  return timingSafeEqual(hash(a), hash(b));
}

export function checkPassword(password: string): boolean {
  return isAuthConfigured() && equal(password, process.env.ADMIN_PASSWORD!);
}

export async function createSession(): Promise<void> {
  const expires = String(Date.now() + LIFETIME_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: LIFETIME_SECONDS,
    path: "/",
  });
}

export async function destroySession(): Promise<void> {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !isAuthConfigured()) return false;
  const [expires, signature] = token.split(".");
  if (!signature || !equal(signature, sign(expires))) return false;
  return Number(expires) > Date.now();
}

/** Вызывается в каждой странице и каждом действии админки. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}
