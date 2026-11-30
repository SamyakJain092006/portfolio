"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/** Desktop section nav that highlights whichever section is in view. */
export function SectionNav({ items }: { items: readonly Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ol className="mt-14 space-y-1">
        {items.map((item, i) => {
          const on = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "true" : undefined}
                className="group flex items-center gap-3 py-1.5 font-mono text-xs uppercase tracking-widest"
              >
                <span className={`tabular transition-colors ${on ? "text-accent" : "text-faint"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`h-px transition-all duration-300 ${on ? "w-14 bg-fg" : "w-6 bg-line-strong group-hover:w-10 group-hover:bg-muted"}`}
                />
                <span className={`transition-colors ${on ? "text-fg" : "text-muted group-hover:text-fg"}`}>
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
