import type { DisclosureRow } from "@/content/localizedPages";
import { Bullets, InfoList } from "./InfoList";

/**
 * 特定商取引法に基づく表記 as an editorial definition list.
 * The wording comes unchanged from the translations; this only decides how it is laid out:
 * - lines like 【初期制作費用】 / [Initial Production Fee] start a sub-headed block;
 * - in the price row each block becomes a price card, and "Basic: ¥250,000/月（税込）"
 *   lines become compact plan tiles;
 * - the amount at the start of a price line is set large, and the rest (/月, 税込…) stays visible next to it.
 */

type Block = { heading?: string; values: string[] };

const HEADING = /^(?:【(.+)】|\[(.+)\])$/;
/** an amount at the start of a line: a currency sign, or digits with thousands separators, optionally a range */
const AMOUNT =
  /^((?:US\$|JPY\s?|[¥$])\s?\d[\d,]*|\d{1,3}(?:,\d{3})+)(?:\s*(?:〜|~|-|–)\s*(?:US\$|JPY\s?|[¥$])?\s?\d{1,3}(?:,\d{3})*)?/;
/** "Basic: ¥250,000/月（税込）" */
const PLAN = /^([A-Za-z][A-Za-z ]*):\s*(.+)$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]+$/i;

function toBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  for (const line of lines) {
    const m = line.match(HEADING);
    if (m) blocks.push({ heading: m[1] ?? m[2], values: [] });
    else if (blocks.length === 0) blocks.push({ values: [line] });
    else blocks[blocks.length - 1].values.push(line);
  }
  return blocks;
}

function Amount({ text, size = "lg" }: { text: string; size?: "lg" | "md" }) {
  const m = text.match(AMOUNT);
  if (!m) return <span>{text}</span>;
  const rest = text.slice(m[0].length);
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1.5">
      <span
        dir="ltr"
        className={`font-zen font-black leading-tight tracking-[0.01em] ${
          size === "lg" ? "text-[clamp(1.35rem,2.4vw,1.7rem)]" : "text-[1.25rem]"
        }`}
      >
        {m[0]}
      </span>
      {rest ? <span className="text-[14px] text-mute">{rest.trim()}</span> : null}
    </span>
  );
}

function PriceBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="grid gap-3">
      {blocks.map((b, i) => {
        const plans = b.values.length > 1 && b.values.every((v) => PLAN.test(v)) ? b.values.map((v) => v.match(PLAN)!) : null;
        return (
          <div key={b.heading ?? i} className="np-price-block border border-ink bg-paper p-5 md:p-6">
            {b.heading ? <p className="text-[13px] font-bold leading-[1.6]">{b.heading}</p> : null}
            {plans ? (
              <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                {plans.map(([, name, price]) => (
                  <li key={name} className="bg-paper-2 px-4 py-4">
                    <span className="block font-unb text-[13px] tracking-[0.06em]">
                      {name}
                      <span className="sr-only">: </span>
                    </span>
                    <span className="mt-2 block">
                      <Amount text={price} size="md" />
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={b.heading ? "mt-2 space-y-1" : "space-y-1"}>
                {b.values.map((v) => (
                  <p key={v} className="text-[15px] leading-[1.85]">
                    <Amount text={v} />
                  </p>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** 支払時期 / 返品・キャンセル: small sub-headed blocks side by side. */
function SubBlocks({ blocks }: { blocks: Block[] }) {
  const cols = blocks.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <div className={`grid gap-x-8 gap-y-5 ${cols}`}>
      {blocks.map((b, i) => (
        <div key={b.heading ?? i} className="border-s-2 border-ink ps-4">
          {b.heading ? <p className="text-[13px] font-bold leading-[1.6] text-mute">{b.heading}</p> : null}
          {b.values.map((v) => (
            <p key={v} className="mt-1 text-[15px] leading-[1.8]">
              {v}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

function RowValue({ row }: { row: DisclosureRow }) {
  const blocks = toBlocks(row.lines ?? []);
  const headed = blocks.some((b) => b.heading);
  const isPrice = headed && blocks.some((b) => b.values.some((v) => AMOUNT.test(v) || PLAN.test(v)));

  return (
    <div className="space-y-4">
      {row.listItems ? (
        <>
          {/* a single heading line above a list (【推奨ブラウザ】) is the list's caption */}
          {blocks.map((b) =>
            b.heading ? (
              <p key={b.heading} className="text-[13px] font-bold leading-[1.6] text-mute">
                {b.heading}
              </p>
            ) : (
              b.values.map((v) => <p key={v}>{v}</p>)
            ),
          )}
          <Bullets items={row.listItems} />
        </>
      ) : isPrice ? (
        <PriceBlocks blocks={blocks} />
      ) : headed ? (
        <SubBlocks blocks={blocks} />
      ) : (
        blocks.flatMap((b) => b.values).map((v) =>
          EMAIL.test(v) ? (
            <p key={v}>
              <a href={`mailto:${v}`} className="np-link underline decoration-1 underline-offset-4">
                {v}
              </a>
            </p>
          ) : (
            <p key={v}>{v}</p>
          ),
        )
      )}
      {row.linesAfter?.map((v) => (
        <p key={v} className="text-[15px] leading-[1.8]">
          {v}
        </p>
      ))}
    </div>
  );
}

export function CommerceList({ rows }: { rows: DisclosureRow[] }) {
  return <InfoList rows={rows.map((row) => ({ label: row.label, content: <RowValue row={row} /> }))} />;
}
