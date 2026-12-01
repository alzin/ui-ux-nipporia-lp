import type { FieldId } from "@/i18n/motion/types";
import { SPRITE, NODES, LINKS, HOT_NODE, PHONE, PHONE_CARDS, BROWSER, CHART, QUAD, ARM } from "@/lib/motion/shapeData";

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
        <g fill="none" stroke={ink}>
          <rect x={BROWSER.win[0]} y={BROWSER.win[1]} width={BROWSER.win[2]} height={BROWSER.win[3]} rx={3} strokeWidth={3.5} />
          <line x1={BROWSER.win[0]} y1={BROWSER.bar} x2={BROWSER.win[0] + BROWSER.win[2]} y2={BROWSER.bar} strokeWidth={2.5} />
          <rect x={BROWSER.url[0]} y={BROWSER.url[1]} width={BROWSER.url[2]} height={BROWSER.url[3]} rx={2.5} strokeWidth={1.8} />
          {BROWSER.dots.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2} fill={i === 2 ? accent : ink} stroke="none" />
          ))}
          <g strokeWidth={2.5}>
            <circle cx={BROWSER.globe.x} cy={BROWSER.globe.y} r={BROWSER.globe.r} />
            <ellipse cx={BROWSER.globe.x} cy={BROWSER.globe.y} rx={BROWSER.globe.r * 0.45} ry={BROWSER.globe.r} />
            <line x1={BROWSER.globe.x - BROWSER.globe.r} y1={BROWSER.globe.y} x2={BROWSER.globe.x + BROWSER.globe.r} y2={BROWSER.globe.y} stroke={accent} strokeWidth={3} />
          </g>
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
        <g>
          <path d={`M${CHART.left} 8V${CHART.base}H${CHART.right}`} fill="none" stroke={ink} strokeWidth={3} />
          {CHART.bars.map(([x, top, w], i) => (
            <rect key={i} x={x} y={top} width={w} height={CHART.base - top} fill={ink} />
          ))}
          <polyline points={CHART.line.map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={accent} strokeWidth={4} strokeLinejoin="round" />
          <polyline
            points={`${CHART.head[0].join(",")} ${CHART.line[CHART.line.length - 1].join(",")} ${CHART.head[1].join(",")}`}
            fill="none"
            stroke={accent}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        </g>
      )}
      {field === "drone" && (
        <g stroke={ink} strokeLinecap="round">
          {QUAD.arms.map(([ax, ay, bx, by, w], i) => (
            <line key={i} x1={ax} y1={ay} x2={bx} y2={by} strokeWidth={w * 1.1} />
          ))}
          {QUAD.rotors.map(([x, y, r, mast], i) => (
            <g key={i}>
              <line x1={x} y1={y} x2={x} y2={y + mast} strokeWidth={2.5} />
              <ellipse cx={x} cy={y} rx={r} ry={r * 0.26} fill="none" strokeWidth={1.6} strokeDasharray="4 3" />
              <line x1={x - r * 0.8} y1={y} x2={x + r * 0.8} y2={y} strokeWidth={3} />
            </g>
          ))}
          {QUAD.legs.map(([ax, ay, bx, by], i) => (
            <line key={i} x1={ax} y1={ay} x2={bx} y2={by} strokeWidth={2.5} />
          ))}
          <rect x={QUAD.body[0]} y={QUAD.body[1]} width={QUAD.body[2]} height={QUAD.body[3]} rx={3} fill={ink} stroke="none" />
          <circle cx={QUAD.cam[0]} cy={QUAD.cam[1]} r={QUAD.cam[2]} fill={accent} stroke={ink} strokeWidth={1.5} />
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
