"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  type FormEvent,
  type ReactNode,
} from "react";
import type { FormState } from "@/app/admin/form-state";

type Props = {
  action: (state: FormState, data: FormData) => Promise<FormState>;
  submitLabel: string;
  /** Очистить поля после успеха: для форм добавления. */
  resetOnSuccess?: boolean;
  children: ReactNode;
};

/** Форма админки: отправляет серверное действие и показывает результат. */
export function ActionForm({
  action,
  submitLabel,
  resetOnSuccess = false,
  children,
}: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (resetOnSuccess && state.message) form.current?.reset();
  }, [resetOnSuccess, state]);

  // Отправляем сами: иначе React очищает поля и при ошибке всё пропадает.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  }

  return (
    <form
      ref={form}
      action={formAction}
      onSubmit={handleSubmit}
      className="space-y-4"
    >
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
