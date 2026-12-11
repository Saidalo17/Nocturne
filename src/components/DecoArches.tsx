// Половины ширины арок в координатах рисунка, от внутренней к внешней.
const arches = [110, 215, 330, 455, 590];
const rays = [-60, -40, -20, 0, 20, 40, 60];

/** Стрельчатый свод ар-деко: симметричные арки и веер лучей тонкой линией. */
export function DecoArches() {
  return (
    <svg
      className="arches"
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMin slice"
      fill="none"
      stroke="#c5a46d"
    >
      {arches.map((half) => {
        const left = 600 - half;
        const right = 600 + half;
        const shoulder = 520 - half * 0.35;
        const top = 190 - half * 0.25;
        return (
          <path
            key={half}
            d={`M${left} 900V${shoulder}C${left} ${shoulder - 190} ${600 - half * 0.4} ${top + 50} 600 ${top}C${600 + half * 0.4} ${top + 50} ${right} ${shoulder - 190} ${right} ${shoulder}V900`}
          />
        );
      })}
      {rays.map((angle) => (
        <path key={angle} d="M600 0V120" transform={`rotate(${angle} 600 0)`} />
      ))}
    </svg>
  );
}
