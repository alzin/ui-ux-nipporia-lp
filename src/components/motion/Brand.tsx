/*
 * Nipporia wordmark and seal (motion redesign).
 * Hand-built monoline letters on a 9-unit stroke. The two i-dots are square
 * "pixels" in 菜の花 yellow: the same unit the particles and the seal use.
 */

type Tone = "onDark" | "onLight";

const LETTERS: { x: number; el: React.ReactNode }[] = [
  { x: 0, el: <path d="M4.5 20V60M4.5 36a15.5 15.5 0 0 1 31 0V60" /> },
  { x: 51, el: <path d="M4.5 20V60" /> },
  { x: 71, el: <><path d="M4.5 20V79" /><circle cx="20" cy="40" r="15.5" /></> },
  { x: 122, el: <><path d="M4.5 20V79" /><circle cx="20" cy="40" r="15.5" /></> },
  { x: 173, el: <circle cx="20" cy="40" r="15.5" /> },
  { x: 224, el: <path d="M4.5 60V20M4.5 40a15.5 15.5 0 0 1 15.5-15.5H26" /> },
  { x: 261, el: <path d="M4.5 20V60" /> },
  { x: 281, el: <><circle cx="20" cy="40" r="15.5" /><path d="M35.5 20V60" /></> },
];

const DOTS = [51, 261];

export function Wordmark({
  tone = "onDark",
  className = "",
  title = "Nipporia",
}: {
  tone?: Tone;
  className?: string;
  title?: string;
}) {
  const ink = tone === "onDark" ? "#F4F1EA" : "#121212";
  return (
    <svg
      viewBox="0 0 321 82"
      role="img"
      aria-label={title}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="none" stroke={ink} strokeWidth="9">
        {LETTERS.map((l) => (
          <g key={l.x} transform={`translate(${l.x} 0)`}>
            {l.el}
          </g>
        ))}
      </g>
      {DOTS.map((x) => (
        <rect
          key={x}
          x={x}
          y={3}
          width={9}
          height={9}
          fill="#FFD21F"
          stroke={tone === "onLight" ? "#121212" : "none"}
          strokeWidth={tone === "onLight" ? 2 : 0}
          className="np-dot"
        />
      ))}
    </svg>
  );
}

/** The square seal: an ink stamp with a paper "n" and one yellow pixel. */
export function Seal({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="64" height="64" rx="6" fill="#121212" />
      <path
        d="M19 48V22M19 33a13 13 0 0 1 26 0V48"
        fill="none"
        stroke="#F4F1EA"
        strokeWidth="7"
      />
      <rect x="44" y="9" width="10" height="10" fill="#FFD21F" />
    </svg>
  );
}
