"use client";

import { useEffect, useRef, useState } from "react";

const navigation = [
  ["projects", "Projects"],
  ["web-builds", "Web"],
  ["about", "About"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export function SiteHeader() {
  const header = useRef(null);
  const bar = useRef(null);
  const [current, setCurrent] = useState("home");

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id));
    const root = document.documentElement;
    let frame;
    function update() {
      frame = null;
      const range = root.scrollHeight - root.clientHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
      const edge = header.current.getBoundingClientRect().bottom + 18;
      const atEnd = range > 0 && scrollY >= range - 1;
      const active = sections.findLast(el => el.getBoundingClientRect().top <= edge);
      // Two destinations can share a row or the same scroll limit.
      const target = sections.find(el => "#" + el.id === location.hash);
      const top = target?.getBoundingClientRect().top;
      const selected = target && top >= -2 && (top <= edge || (atEnd && top < innerHeight));
      setCurrent(selected ? target.id : atEnd ? "contact" : active?.id ?? "home");
      bar.current.style.transform = "scaleX(" + progress + ")";
    }
    function schedule() {
      frame ??= requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, {passive: true});
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header ref={header} className="site-header" data-section={current}>
      <div className="reading-progress" ref={bar} aria-hidden="true" />
      <a className="wordmark" href="#home" aria-label="SATURNMADE home">
        <svg
          className="saturn-mark"
          viewBox="0 0 40 40"
          width="32"
          height="32"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="10.5" fill="currentColor" />
          <g transform="rotate(-24 20 20)">
            <path
              d="M3 20a17 5.5 0 0 0 34 0"
              fill="none"
              stroke="var(--canvas)"
              strokeWidth="5"
            />
            <ellipse
              cx="20"
              cy="20"
              rx="17"
              ry="5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
            />
          </g>
        </svg>
        SATURNMADE
      </a>
      <nav aria-label="Main navigation">
        {navigation.map(([id, label]) => (
          <a key={id} href={"#" + id} aria-current={current === id ? "location" : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
