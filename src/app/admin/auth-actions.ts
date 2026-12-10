"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  checkPassword,
  createSession,
  destroySession,
  isAuthConfigured,
} from "@/lib/auth";
import { allowAttempt } from "@/lib/rate-limit";
import type { FormState } from "./form-state";

export async function login(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  if (!isAuthConfigured()) {
    return { error: "Задайте ADMIN_PASSWORD и SESSION_SECRET в файле .env." };
  }
  const ip = (await headers()).get("x-forwarded-for") ?? "local";
  if (!allowAttempt(`login:${ip}`, 5, 15 * 60 * 1000)) {
    return { error: "Слишком много попыток. Подождите 15 минут." };
  }
  if (!checkPassword(String(data.get("password") ?? ""))) {
    return { error: "Неверный пароль." };
  }
  await createSession();
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/admin/login");
}
