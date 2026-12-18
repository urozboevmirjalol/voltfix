"use client";
import { useState } from "react";
import MasterCard from "./MasterCard";
import { CATS, MASTERS, REGIONS } from "@/lib/data";

export default function MastersGrid() {
  const [cat, setCat] = useState("all");
  const [region, setRegion] = useState("all");
  const usedCats = CATS.filter((c) => MASTERS.some((m) => m.cats.includes(c.id)));
  const list = MASTERS.filter(
    (m) => (cat === "all" || m.cats.includes(cat as never)) && (region === "all" || m.region === region)
  );
  return (
    <>
      <div className="filter-row">
        <span className="filter-label">Hudud</span>
        {["all", ...REGIONS].map((r) => (
          <button key={r} className={`chip ${region === r ? "active" : ""}`} onClick={() => setRegion(r)}>
            {r === "all" ? "Butun viloyat" : r}
          </button>
        ))}
      </div>
      <div className="filter-row">
        <span className="filter-label">Yo&apos;nalish</span>
        {[{ id: "all", name: "Barchasi" }, ...usedCats].map((c) => (
          <button key={c.id} className={`chip ${cat === c.id ? "active" : ""}`} onClick={() => setCat(c.id)}>{c.name}</button>
        ))}
      </div>
      <div className="masters">{list.map((m) => <MasterCard key={m.slug} m={m} />)}</div>
      {!list.length && (
        <p style={{ textAlign: "center", color: "var(--ink-2)", padding: 40 }}>
          Bu hududda tanlangan yo&apos;nalish bo&apos;yicha usta yo&apos;q. Boshqa hududni tanlang.
        </p>
      )}
    </>
  );
}
