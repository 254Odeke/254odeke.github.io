"use client";

import { useState } from "react";
import { skyGradient } from "../lib/sky.ts";

export default function Hero() {
  const [sun, setSun] = useState(60);

  return (
    <header className="hero" style={{ background: skyGradient(sun) }}>
      <div className="sun" style={{ bottom: `${sun}%` }} />
      <div className="wrap hero-grid">
        <div className="intro">
          <h1>Daniel Odeke</h1>
          <p className="lead">
            I&apos;m a solutions architect in Nairobi. I move organisations off paper and spreadsheets and onto cloud
            systems their staff can run.
          </p>
          <nav aria-label="Main">
            <a className="button" href="#work">
              See My Work
            </a>
            <a href="https://www.linkedin.com/in/daniel-o-529011166">LinkedIn</a>
            <a href="https://github.com/254Odeke">GitHub</a>
          </nav>
          <div className="control">
            <label htmlFor="sun">Move the Sun</label>
            <input
              id="sun"
              type="range"
              min={2}
              max={90}
              value={sun}
              aria-valuetext={`${sun} degrees above the horizon`}
              onChange={(e) => setSun(Number(e.target.value))}
            />
            <p>
              My first degree was in physics. This sky is calculated from Rayleigh scattering, the reason a clear sky is
              blue and a sunset is not.
            </p>
          </div>
        </div>
        <img src="/daniel-odeke.png" width={400} height={423} alt="Daniel Odeke in a navy suit, blue tie and glasses, smiling" />
      </div>
    </header>
  );
}
