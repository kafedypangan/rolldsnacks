"use client";

import { useEffect, useRef, useState } from "react";
import { TickBox } from "./FlavorTicks";

type Item = { slug: string; name: string };

// Plain anchor links (work without JS). JS only marks the flavor in view with the tick.
export function FlavorSwitcher({ items, label }: { items: Item[]; label: string }) {
  const [active, setActive] = useState(items[0]?.slug);
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const navHeight = navRef.current?.offsetHeight ?? 0;
      let current = items[0]?.slug;
      for (const { slug } of items) {
        const el = document.getElementById(slug);
        if (!el) continue;
        // A section counts as "in view" once it reaches where an anchor jump would put it.
        const offset = Math.max(navHeight, parseFloat(getComputedStyle(el).scrollMarginTop) || 0) + 2;
        if (el.getBoundingClientRect().top <= offset) current = slug;
      }
      // At the very bottom, the last section is the one being read.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = items[items.length - 1]?.slug;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  // Keep the active flavor visible in the bar on narrow screens.
  useEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    if (!list || !el) return;
    const left = el.offsetLeft - list.offsetLeft;
    if (left < list.scrollLeft || left + el.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: left - 16, behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav ref={navRef} aria-label={label} className="sticky top-0 z-10 bg-surface border-b-4 border-ink">
      <ul ref={listRef} className="rd-ticks flex-row! gap-24! overflow-x-auto px-16! py-12! md:px-48! [scrollbar-width:none]">
        {items.map(({ slug, name }) => {
          const on = slug === active;
          return (
            <li key={slug} data-slug={slug} className={`rd-tick shrink-0${on ? " rd-tick--on" : ""}`}>
              <a href={`#${slug}`} aria-current={on ? "location" : undefined} className="flex items-center gap-16 no-underline">
                <TickBox />
                {name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
