import React, { useState } from 'react';
import { Icons } from '../08-icons/Icons';

export interface AccordionItem {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
  allowMultiple?: boolean;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  defaultOpenId,
  allowMultiple = false,
  className = '',
}) => {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={`border-t border-neutral-300 divide-y divide-neutral-300 ${className}`}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="transition-colors">
            <h3>
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                aria-controls={`accordion-content-${item.id}`}
                className="w-full flex items-center justify-between py-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-navy"
              >
                <div className="flex flex-col">
                  <span className="font-mono text-xs uppercase tracking-wider text-warm-black group-hover:text-indigo-navy transition-colors">
                    {item.title}
                  </span>
                  {item.subtitle && (
                    <span className="font-sans text-xs text-neutral-500 mt-0.5">
                      {item.subtitle}
                    </span>
                  )}
                </div>
                <span className="ml-4 flex-shrink-0 text-warm-black group-hover:text-indigo-navy transition-transform duration-200">
                  {isOpen ? (
                    <Icons.Minus className="w-4 h-4" />
                  ) : (
                    <Icons.Plus className="w-4 h-4" />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={`accordion-content-${item.id}`}
              role="region"
              aria-labelledby={`accordion-title-${item.id}`}
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-[1000px] pb-5 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="font-sans text-sm text-warm-black/90 leading-relaxed pr-6">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
