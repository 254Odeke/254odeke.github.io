"use client";

import { useState } from "react";
import { skyGradient } from "../lib/sky.ts";

export default function SkyWindow() {
  const [sun, setSun] = useState(4);

  return (
    <div className="sky-window">
      <div className="pane" style={{ background: skyGradient(sun) }}>
        <div className="sun" style={{ transform: `translateY(${-3.2 * sun}px)` }} />
      </div>
      <label htmlFor="sun">Raise the Sun</label>
      <input
        id="sun"
        type="range"
        min={2}
        max={90}
        value={sun}
        aria-valuetext={`${sun} degrees above the horizon`}
        onChange={(e) => setSun(Number(e.target.value))}
      />
    </div>
  );
}
