"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { sections, type SectionId } from "@/lib/content";

/**
 * Floating pill navigation. On the home page it tracks which section is in
 * view and glides a highlight under the matching link.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<SectionId | null>(null);
  const current = isHome ? active : null;

  const listRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  // Work out which section sits under a line 40% down the viewport.
  useEffect(() => {
    if (!isHome) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;

      let next: SectionId | null = null;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) next = id;
      }
      if (atBottom) next = sections[sections.length - 1].id;
      setActive(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isHome]);

  // Slide the highlight pill to the active link (and keep it there on resize).
  useLayoutEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    if (!list || !pill) return;

    const place = () => {
      const link = current
        ? list.querySelector<HTMLElement>(`[data-section="${current}"]`)
        : null;
      if (!link) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.width = `${link.offsetWidth}px`;
      pill.style.transform = `translateX(${link.offsetLeft}px)`;
    };

    place();
    const resize = new ResizeObserver(place);
    resize.observe(list);
    return () => resize.disconnect();
  }, [current]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        aria-label="Primary"
        className="fade-down pointer-events-auto flex items-center rounded-full border border-line bg-bg/70 p-1 shadow-[0_10px_40px_-16px_rgb(0_0_0/0.25)] backdrop-blur-xl backdrop-saturate-150"
      >
        <Link
          href={isHome ? "#top" : "/"}
          aria-label="Yang Liu, home"
          className="flex h-8 items-center rounded-full px-3 font-serif text-xl leading-none italic transition-colors hover:text-accent"
        >
          Y<span className="text-accent">.</span>
        </Link>

        <span aria-hidden className="mx-1 h-4 w-px bg-line" />

        <div ref={listRef} className="relative">
          <span
            ref={pillRef}
            aria-hidden
            className="absolute inset-y-0 left-0 rounded-full bg-fg/[0.07] opacity-0 transition-[transform,width,opacity] duration-500 ease-out-soft"
          />
          <ul className="flex items-center">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  data-section={id}
                  aria-current={current === id ? "true" : undefined}
                  className={`relative block rounded-full px-3 py-1.5 text-[13px] transition-colors duration-300 ${
                    current === id ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
