"use client";

import { useState } from "react";
import { skyGradient } from "../lib/sky.ts";

export default function SkyWindow() {
  const [sun, setSun] = useState(50);

  function move(degrees: number) {
    setSun(degrees);
    // The sky sits in the layout, behind every page, so it is changed directly.
    const sky = document.querySelector<HTMLElement>(".sky");
    sky?.style.setProperty("background", skyGradient(degrees));
    sky?.style.setProperty("--warmth", String(Math.max(0, 1 - degrees / 25)));
  }

  return (
    <div className="glass sun-control">
      <label htmlFor="sun">Move the Sun</label>
      <input
        id="sun"
        type="range"
        min={2}
        max={90}
        value={sun}
        aria-valuetext={`${sun} degrees above the horizon`}
        onChange={(e) => move(Number(e.target.value))}
      />
      <p className="ends" aria-hidden="true">
        <span>Sunset</span>
        <span>Midday</span>
      </p>
    </div>
  );
}
