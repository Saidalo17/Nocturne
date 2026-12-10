type Props = { action: () => Promise<void>; what: string };

/** Удаление в два нажатия, чтобы не стереть случайно. */
export function DeleteButton({ action, what }: Props) {
  return (
    <details className="mt-3">
      <summary className="cursor-pointer text-neon">Удалить</summary>
      <form action={action} className="mt-2">
        <button
          type="submit"
          className="rounded-full border border-neon px-5 py-2 font-semibold text-neon"
        >
          Да, удалить «{what}»
        </button>
      </form>
    </details>
  );
}
