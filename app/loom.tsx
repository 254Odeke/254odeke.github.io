"use client";

import { useRef, useState } from "react";
import { cloths, weave } from "../lib/kanga.ts";
import Kanga from "./kanga";

export default function Loom() {
  const [message, setMessage] = useState("");
  const svg = useRef<SVGSVGElement>(null);
  const cloth = message.trim() ? weave(message) : cloths.art;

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
      <div className="loom-controls glass">
        <div>
          <label htmlFor="message">What Should Change Where You Live?</label>
          <input
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={36}
            placeholder="Clean Water for Every School"
            autoComplete="off"
          />
        </div>
        <button type="button" className="button" onClick={save}>
          Save Your Kanga
        </button>
        <p>Your words stay in your browser. Nobody else sees them unless you share your kanga.</p>
      </div>
    </div>
  );
}
