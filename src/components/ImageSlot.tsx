"use client";

import { useState } from "react";

export function ImageSlot({ src, alt }: { src: string; alt: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <div className="image-slot" style={{width: "100%", height: "100%"}}>
      <span className="placeholder">{alt}</span>
      {/* Original project image */}
      {!missing && <img src={src} alt={alt} onError={() => setMissing(true)} />}
    </div>
  );
}
