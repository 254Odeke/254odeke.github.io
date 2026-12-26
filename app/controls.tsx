"use client";

import { useEffect, useState } from "react";

const OPTIONS = [
  ["text", "Larger Text"],
  ["contrast", "Stronger Contrast"],
  ["still", "Less Movement"],
] as const;

const KEY = "accessibility";
const NEAR_TOP = 80;
/** Matches scroll-padding-top in globals.css. */
const HEADING_AT = 96;

function read(): string[] {
  try {
    return (localStorage.getItem(KEY) ?? "").split(" ");
  } catch {
    return []; // Storage is blocked: the choices last for this visit only.
  }
}

function step(direction: 1 | -1) {
  const stops = [...document.querySelectorAll(".hero, section, #contact")];
  const tops = stops.map((stop) => stop.getBoundingClientRect().top - HEADING_AT);
  const next = direction === 1 ? tops.findIndex((top) => top > 4) : tops.findLastIndex((top) => top < -4);
  if (next > 0) stops[next].scrollIntoView();
  else if (direction === -1) scrollTo({ top: 0 });
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Controls() {
  const [on, setOn] = useState<string[]>([]);

  useEffect(() => {
    setOn(read().filter((name) => OPTIONS.some(([option]) => option === name)));
    let last = scrollY;
    function onScroll() {
      const moved = scrollY - last;
      if (Math.abs(moved) < 8 && scrollY > NEAR_TOP) return;
      // The header leaves on the way up and returns on the way down. It always shows at the top of the page.
      document.documentElement.toggleAttribute("data-header-hidden", moved < 0 && scrollY > NEAR_TOP);
      last = scrollY;
    }
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    for (const [name] of OPTIONS) document.documentElement.toggleAttribute(`data-${name}`, on.includes(name));
  }, [on]);

  function toggle(name: string) {
    const next = on.includes(name) ? on.filter((other) => other !== name) : [...on, name];
    setOn(next);
    try {
      localStorage.setItem(KEY, next.join(" "));
    } catch {
      // See read().
    }
  }

  return (
    <>
      <div className="controls glass" role="group" aria-label="Page Controls">
        <button type="button" aria-label="Previous Section" onClick={() => step(-1)}>
          <Icon d="M12 19V5M6 11l6-6 6 6" />
        </button>
        <button type="button" aria-label="Next Section" onClick={() => step(1)}>
          <Icon d="M12 5v14M6 13l6 6 6-6" />
        </button>
        <button type="button" aria-label="Accessibility" popoverTarget="accessibility">
          <Icon d="M12 4.5v.01M5 9l7 1.5L19 9M12 10.5V14l-3.5 6M12 14l3.5 6" />
        </button>
      </div>
      <div id="accessibility" popover="auto" className="glass" role="dialog" aria-label="Accessibility">
        <h2>Accessibility</h2>
        {OPTIONS.map(([name, label]) => (
          <label key={name}>
            <input type="checkbox" checked={on.includes(name)} onChange={() => toggle(name)} />
            {label}
          </label>
        ))}
        <p>Your choices are kept on this device only.</p>
      </div>
    </>
  );
}
