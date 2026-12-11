import { AmbientLight } from "./AmbientLight";
import { DecoArches } from "./DecoArches";

/**
 * Фон всех страниц: зал джаз-клуба в полутьме, своды ар-деко, свет и дым.
 * Стили лежат в backdrop.css, зерно задано в globals.css.
 */
export function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="backdrop-scene pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="lounge" />
      <DecoArches />
      <AmbientLight />
      <div className="smoke" />
      <div className="vignette" />
    </div>
  );
}
