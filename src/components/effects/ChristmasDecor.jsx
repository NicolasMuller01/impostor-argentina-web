import { prefersReducedMotion } from '../../utils/animations';

const BULB_COLORS = ['#f6bf3b', '#fffaf3', '#4caf7a', '#ff6b5e'];
const SWAGS = [0, 1, 2, 3, 4, 5];
const SWAG_WIDTH = 62;
const BULBS_PER_SWAG = [[12.4, 11], [31, 14], [49.6, 11]];

/** Guirnalda de luces de la cabecera. Ocupa su propia franja, sin tapar el título. */
export function StringLights() {
  return (
    <svg className="xmas-lights" viewBox="0 0 372 18" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <path d={`M0 2${' q31 16 62 0'.repeat(SWAGS.length)}`} fill="none" stroke="currentColor" strokeWidth="1.2" />
      {SWAGS.flatMap((swag) =>
        BULBS_PER_SWAG.map(([x, y], i) => {
          const index = swag * BULBS_PER_SWAG.length + i;
          return (
            <ellipse
              key={index}
              className="xmas-bulb"
              cx={swag * SWAG_WIDTH + x}
              cy={y}
              rx="2.6"
              ry="3.5"
              fill={BULB_COLORS[index % BULB_COLORS.length]}
              style={{ animationDelay: `${-(index % 4) * 0.6}s` }}
            />
          );
        }),
      )}
    </svg>
  );
}

const FLAKES = Array.from({ length: 25 }, (_, i) => {
  const duration = 11 + ((i * 7) % 10);
  return {
    id: i,
    left: (i * 37 + 5) % 100,
    restTop: (i * 61 + 9) % 100,
    size: 4 + ((i * 5) % 6),
    opacity: 0.5 + ((i * 3) % 5) * 0.1,
    drift: ((i * 29) % 50) - 25,
    duration,
    // Retraso negativo: la nevada ya está repartida al cargar.
    delay: -((i * 13) % 21) * (duration / 21),
  };
});

/** Nieve detrás del contenido. Con movimiento reducido, los copos quedan quietos. */
export function Snowfall() {
  const still = prefersReducedMotion();

  return (
    <div className={`xmas-snow ${still ? 'still' : ''}`} aria-hidden="true">
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          style={{
            left: `${flake.left}%`,
            top: still ? `${flake.restTop}%` : 0,
            width: flake.size,
            height: flake.size,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            '--flake-opacity': flake.opacity,
            '--flake-drift': `${flake.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

export function SantaHat() {
  return (
    <svg className="xmas-hat" viewBox="0 0 48 36" aria-hidden="true" focusable="false">
      <path d="M8 27C10 12 20 3 30 4c7 1 11 7 12 15l-5 1c-1-4-3-6-5-6 3 4 5 8 6 13Z" fill="#c62828" />
      <path d="M32 14c3 4 5 8 6 13h-6c0-5-1-9-3-12Z" fill="#8e1b1b" />
      <rect x="4" y="25" width="38" height="9" rx="4.5" fill="#fffaf3" stroke="#e3d3c0" />
      <circle cx="40" cy="20" r="5" fill="#fffaf3" stroke="#e3d3c0" />
    </svg>
  );
}
