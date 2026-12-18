"use client";
import { useState } from "react";
import { FAQ } from "@/lib/data";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="reveal">
      {FAQ.map(([q, a], i) => (
        <div key={q} className={`faq-item ${open === i ? "open" : ""}`}>
          <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {q}<span className="pm">+</span>
          </button>
          <div className="faq-a"><div><p>{a}</p></div></div>
        </div>
      ))}
    </div>
  );
}
