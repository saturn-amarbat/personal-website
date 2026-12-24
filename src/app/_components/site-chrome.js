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
      const edge = header.current.offsetHeight + 2;
      const section = sections.findLast(el => el.getBoundingClientRect().top <= edge);
      setCurrent(range > 0 && scrollY >= range - 1 ? "contact" : section?.id ?? "home");
      bar.current.style.transform = "scaleX(" + progress + ")";
    }
    function schedule() {
      frame ??= requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, {passive: true});
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header ref={header} className="site-header" data-section={current}>
      <div className="reading-progress" ref={bar} aria-hidden="true" />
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
