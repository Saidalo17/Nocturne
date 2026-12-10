/** Золотой луч, который медленно ходит по «сцене». */
export function Spotlight() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
    >
      <div className="spotlight" />
    </div>
  );
}
