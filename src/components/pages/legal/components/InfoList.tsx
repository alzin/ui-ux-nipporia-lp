/**
 * Editorial definition list: hairline rules between rows, no outer box.
 * Label (a small bold caption with the yellow pixel) over the value on phones,
 * a fixed label column beside it from md up.
 */
export function InfoList({ rows }: { rows: { label: string; content: React.ReactNode }[] }) {
  return (
    <dl className="border-t border-ink/25">
      {rows.map((row) => (
        <div
          key={row.label}
          className="np-info-row grid gap-y-3 border-b border-ink/25 py-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-x-10 md:py-8"
        >
          <dt className="flex items-start gap-2.5 text-[13px] font-bold leading-[1.7] tracking-[0.02em]">
            <span aria-hidden="true" className="mt-[0.45em] inline-block h-2 w-2 flex-shrink-0 bg-nano ring-1 ring-ink" />
            <span>{row.label}</span>
          </dt>
          <dd className="min-w-0 text-[16px] leading-[1.85] [line-break:strict]">{row.content}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The site's bullet list: small ink squares. */
export function Bullets({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={columns ? "grid gap-x-10 gap-y-2.5 sm:grid-cols-2" : "space-y-2"}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.72em] inline-block h-1.5 w-1.5 flex-shrink-0 bg-ink" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
