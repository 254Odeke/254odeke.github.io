"use client";

import { useRef, useState } from "react";
import { cloths, weaveFromName } from "../lib/kanga.ts";
import Kanga from "./kanga";

export default function Loom() {
  const [name, setName] = useState("");
  const svg = useRef<SVGSVGElement>(null);
  const cloth = name.trim() ? weaveFromName(name) : cloths.art;

  function save() {
    if (!svg.current) return;
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg.current)], { type: "image/svg+xml" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-kanga.svg";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="loom">
      <Kanga ref={svg} cloth={cloth} id="loom" width={900} height={560} />
      <div className="loom-controls">
        <div>
          <label htmlFor="name">Type Your Name to Print Your Own Cloth</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="off" spellCheck={false} />
        </div>
        <button type="button" className="button" onClick={save}>
          Keep This Cloth
        </button>
        <p aria-live="polite">
          <span lang="sw">{cloth.saying}</span>: {cloth.meaning.toLowerCase()}. Your name stays in your browser.
        </p>
      </div>
    </div>
  );
}
