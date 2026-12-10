"use client";

import { useActionState, type ReactNode } from "react";
import type { FormState } from "@/app/admin/form-state";

type Props = {
  action: (state: FormState, data: FormData) => Promise<FormState>;
  submitLabel: string;
  children: ReactNode;
};

/** Форма админки: отправляет серверное действие и показывает результат. */
export function ActionForm({ action, submitLabel, children }: Props) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="space-y-4">
      {children}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-brass px-6 py-2.5 font-semibold text-night disabled:opacity-60"
        >
          {pending ? "Сохраняю…" : submitLabel}
        </button>
        <p role="status" className={state.error ? "text-neon" : "text-brass"}>
          {state.error ?? state.message}
        </p>
      </div>
    </form>
  );
}
