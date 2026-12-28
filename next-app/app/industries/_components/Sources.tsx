import { SourceLink } from "@/components/page";

/** The documents behind a section, with the date they were last read. */
export function Sources({ items, checked = "2026-12-27" }: { items: { label: string; href?: string }[]; checked?: string }) {
  return (
    <div className="max-w-3xl text-sm leading-relaxed text-slate-600">
      <p>
        Sources, last checked <time dateTime={checked}>{Number(checked.slice(8))} December 2026</time>:
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {items.map((item) => (
          <li key={item.label}>
            {item.href ? (
              <SourceLink href={item.href}>
                <span className="inline-block py-1">{item.label}</span>
              </SourceLink>
            ) : (
              item.label
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
