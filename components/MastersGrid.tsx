"use client";
import { useState } from "react";
import MasterCard from "./MasterCard";
import { CATS, MASTERS } from "@/lib/data";

export default function MastersGrid() {
  const [cat, setCat] = useState("all");
  const usedCats = CATS.filter((c) => MASTERS.some((m) => m.cats.includes(c.id)));
  const list = cat === "all" ? MASTERS : MASTERS.filter((m) => m.cats.includes(cat as never));
  return (
    <>
      <div className="filter-row">
        {[{ id: "all", name: "Barchasi" }, ...usedCats].map((c) => (
          <button key={c.id} className={`chip ${cat === c.id ? "active" : ""}`} onClick={() => setCat(c.id)}>{c.name}</button>
        ))}
      </div>
      <div className="masters">{list.map((m) => <MasterCard key={m.slug} m={m} />)}</div>
    </>
  );
}
