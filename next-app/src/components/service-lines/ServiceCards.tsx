import type { ReactNode } from "react";
import { PageLink } from "@/components/page";
import { ServiceLineMark, type ServiceLineId } from "./ServiceLineMark";

export type ServiceCard = {
  /** Generic name first, product name second. */
  title: string;
  text: ReactNode;
  href: string;
  linkText: string;
  mark?: ServiceLineId;
};

export function ServiceCards({ cards }: { cards: ServiceCard[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <div key={card.title} className="flex flex-col rounded-[14px] border border-[#d2cedd] bg-white p-6 shadow-sm">
          {card.mark && <div className="mb-4"><ServiceLineMark line={card.mark} /></div>}
          <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
          <p className="mt-2 flex-1 text-base leading-relaxed text-slate-600">{card.text}</p>
          <p className="mt-3 flex min-h-11 items-center text-base">
            <PageLink href={card.href}>{card.linkText}</PageLink>
          </p>
        </div>
      ))}
    </div>
  );
}
