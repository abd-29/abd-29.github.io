"use client";
import { useEffect, useState } from "react";

export function Typewriter({ text }: { text: string }) {
  const [value, setValue] = useState(text);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    const timer = setInterval(() => {
      setValue(text.slice(0, ++index));
      if (index >= text.length) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, [text]);
  return <><span>{value}</span><span className="cursor" aria-hidden="true"> |</span></>;
}
