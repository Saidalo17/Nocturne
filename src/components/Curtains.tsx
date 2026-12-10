/** Бархатный занавес по краям сцены. */
export function Curtains() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="curtain curtain-left" />
      <div className="curtain curtain-right" />
      <div className="valance" />
    </div>
  );
}
