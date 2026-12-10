/** Фон всех страниц: золотистый свет и дым. Зерно задано в globals.css. */
export function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      <div className="glow glow-c" />
      <div className="smoke" />
    </div>
  );
}
