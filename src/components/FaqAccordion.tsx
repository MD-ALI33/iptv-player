import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/data/siteData';

export function FaqAccordion({ items, idPrefix = 'faq' }: { items: FaqItem[]; idPrefix?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#253145] border-y border-[#253145]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const btnId = `${idPrefix}-q-${idx}`;
        const panelId = `${idPrefix}-a-${idx}`;
        return (
          <div key={item.q} className="transition-colors hover:bg-[#0b111b]/60">
            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left text-[16px] sm:text-[17px] font-bold text-[#f5f7fc] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#28a8ff]"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#72a9ff] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-all duration-200 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#a8b0bf] pr-6">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
