import type { FieldId } from "@/i18n/motion/types";
import { SPRITE, NODES, LINKS, HOT_NODE, PHONE, PHONE_CARDS, DRONE, ARM } from "@/lib/motion/shapeData";

/**
 * Static drawing of each field's shape. Used as the reduced-motion and
 * no-WebGL fallback, and anywhere a still version of the motif is needed.
 */
export function FieldGlyph({
  field,
  className = "",
  ink = "currentColor",
}: {
  field: FieldId;
  className?: string;
  ink?: string;
}) {
  const accent = "#FFD21F";
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      {field === "game" && (
        <g transform="translate(15 18)">
          {SPRITE.flatMap((row, y) =>
            row.split("").map((ch, x) =>
              ch === "X" ? (
                <rect key={`${x}-${y}`} x={x * 7} y={y * 7} width={7} height={7} fill={y === 5 && (x === 0 || x === 9) ? accent : ink} />
              ) : null,
            ),
          )}
        </g>
      )}
      {field === "ai" && (
        <g>
          {LINKS.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke={ink} strokeWidth={2.5} />
          ))}
          {NODES.map(([x, y], i) => (
            <rect key={i} x={x - 5} y={y - 5} width={10} height={10} fill={i === HOT_NODE ? accent : ink} stroke={ink} strokeWidth={i === HOT_NODE ? 2 : 0} />
          ))}
        </g>
      )}
      {field === "web" && (
        <g fill="none" stroke={ink} strokeWidth={3}>
          <circle cx="50" cy="50" r="40" />
          <ellipse cx="50" cy="50" rx="18" ry="40" />
          <ellipse cx="50" cy="50" rx="40" ry="14" />
          <path d="M10 50H90M50 10V90" />
          <rect x="72" y="16" width="10" height="10" fill={accent} stroke={ink} strokeWidth={2} />
        </g>
      )}
      {field === "mobile" && (
        <g>
          <rect x={PHONE.x} y={PHONE.y} width={PHONE.w} height={PHONE.h} rx={PHONE.r} fill="none" stroke={ink} strokeWidth={3.5} />
          {PHONE_CARDS.map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx={2} fill={i === 1 ? accent : ink} stroke={ink} strokeWidth={i === 1 ? 2 : 0} />
          ))}
          <rect x={44} y={82} width={12} height={3} fill={ink} />
        </g>
      )}
      {field === "marketing" && (
        <g fill="none" stroke={ink} strokeWidth={3.5}>
          <circle cx="50" cy="50" r="12" />
          <circle cx="50" cy="50" r="26" strokeDasharray="10 6" />
          <circle cx="50" cy="50" r="40" strokeDasharray="4 7" />
          <rect x="45" y="45" width="10" height="10" fill={accent} stroke={ink} strokeWidth={2} />
        </g>
      )}
      {field === "drone" && (
        <g>
          {DRONE.rotors.map(([x, y], i) => (
            <g key={i}>
              <line x1={50} y1={50} x2={x} y2={y} stroke={ink} strokeWidth={4} />
              <circle cx={x} cy={y} r={DRONE.rotorR} fill="none" stroke={ink} strokeWidth={2.5} strokeDasharray="5 4" />
              <line x1={x - 12} y1={y} x2={x + 12} y2={y} stroke={ink} strokeWidth={3.5} />
            </g>
          ))}
          <rect x={DRONE.body[0]} y={DRONE.body[1]} width={DRONE.body[2]} height={DRONE.body[3]} fill={ink} />
          <rect x={46} y={46} width={8} height={8} fill={accent} />
        </g>
      )}
      {field === "robotics" && (
        <g stroke={ink} strokeLinecap="square">
          <rect x={ARM.base[0]} y={ARM.base[1]} width={ARM.base[2]} height={ARM.base[3]} fill={ink} stroke="none" />
          <line x1={ARM.shoulder[0]} y1={ARM.shoulder[1]} x2={ARM.elbow[0]} y2={ARM.elbow[1]} strokeWidth={7} />
          <line x1={ARM.elbow[0]} y1={ARM.elbow[1]} x2={ARM.wrist[0]} y2={ARM.wrist[1]} strokeWidth={6} />
          <line x1={ARM.wrist[0]} y1={ARM.wrist[1]} x2={72} y2={28} strokeWidth={5} />
          {ARM.fingers.map(([a, b, c2, d], i) => (
            <line key={i} x1={a} y1={b} x2={c2} y2={d} strokeWidth={3.5} />
          ))}
          <circle cx={ARM.shoulder[0]} cy={ARM.shoulder[1]} r={6} fill={ink} />
          <circle cx={ARM.elbow[0]} cy={ARM.elbow[1]} r={6} fill={ink} />
          <rect x={ARM.block[0]} y={ARM.block[1]} width={ARM.block[2]} height={ARM.block[3]} fill={accent} strokeWidth={2} />
        </g>
      )}
    </svg>
  );
}
