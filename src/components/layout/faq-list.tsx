"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { FAQ } from "@/lib/faq";
import { AccordionItem } from "@/components/ui/accordion";

export function FaqList() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return FAQ;
    return FAQ.map((group) => ({
      ...group,
      items: group.items.filter((item) => `${item.q} ${item.a}`.toLowerCase().includes(term)),
    })).filter((group) => group.items.length);
  }, [query]);
  const count = filtered.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div>
      <div className="relative">
        <Search className="text-muted pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" aria-hidden />
        <label htmlFor="faq-search" className="sr-only">
          Search questions
        </label>
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search questions, e.g. delivery"
          className="border-line-strong focus:border-ink h-13 w-full rounded-full border pr-4 pl-12 outline-none"
        />
      </div>
      <p className="text-muted mt-3 text-sm" aria-live="polite">
        {query.trim() ? `${count} matching ${count === 1 ? "question" : "questions"}` : `${count} questions`}
      </p>
      <div className="mt-6 space-y-10">
        {filtered.map((group) => (
          <section key={group.category}>
            <h2 className="font-display mb-2 text-xl font-bold">{group.category}</h2>
            <div className="border-line border-t">
              {group.items.map((item) => (
                <AccordionItem key={item.q} title={item.q} defaultOpen={Boolean(query.trim())}>
                  <p>{item.a}</p>
                </AccordionItem>
              ))}
            </div>
          </section>
        ))}
        {count === 0 && (
          <p className="bg-surface text-muted rounded-lg p-6">
            No questions match. Try another word or contact us — we reply within a day.
          </p>
        )}
      </div>
    </div>
  );
}
