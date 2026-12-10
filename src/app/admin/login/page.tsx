import { redirect } from "next/navigation";
import { ActionForm } from "@/components/admin/ActionForm";
import { Field } from "@/components/admin/Field";
import { isAdmin } from "@/lib/auth";
import { login } from "../auth-actions";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="mx-auto max-w-sm px-5 pt-32">
      <h1 className="mb-8 text-4xl">Вход в админку</h1>
      <ActionForm action={login} submitLabel="Войти">
        <Field
          label="Пароль"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </ActionForm>
    </main>
  );
}
