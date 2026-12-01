import type { DisclosureRow } from "@/content/localizedPages";

interface CommerceTableProps {
  rows: DisclosureRow[];
  rtl: boolean;
}

/** Ink-ruled definition table. Stacks label over value on phones, two columns from md up. */
export function CommerceTable({ rows, rtl }: CommerceTableProps) {
  return (
    <table className="block w-full border-2 border-ink md:table md:border-collapse" dir={rtl ? "rtl" : "ltr"}>
      <tbody className="block md:table-row-group">
        {rows.map((row) => (
          <tr key={row.label} className="block border-b border-ink last:border-b-0 md:table-row md:border-b">
            <th
              scope="row"
              className="block bg-paper-2 px-5 py-3 text-start align-top text-[14px] font-bold leading-relaxed md:table-cell md:w-[34%] md:border-e md:border-ink md:px-6 md:py-5"
            >
              {row.label}
            </th>
            <td className="block bg-paper px-5 py-4 text-start align-top text-[15px] leading-[1.85] md:table-cell md:px-6 md:py-5">
              {row.lines?.map((line, lineIndex) => (
                <p
                  key={`${row.label}-line-${lineIndex}`}
                  className={lineIndex < (row.lines?.length || 0) - 1 ? "mb-2" : ""}
                >
                  {line}
                </p>
              ))}

              {row.listItems ? (
                <ul className="space-y-1.5">
                  {row.listItems.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] inline-block h-1.5 w-1.5 flex-shrink-0 bg-ink" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {row.linesAfter?.map((line, lineIndex) => (
                <p key={`${row.label}-after-${lineIndex}`} className={lineIndex === 0 ? "mt-3" : "mt-2"}>
                  {line}
                </p>
              ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
