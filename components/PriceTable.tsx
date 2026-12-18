"use client";
import { useEffect, useMemo, useState } from "react";
import { CATS, PRICES, catName, fmt, fmtTime, fmtWarr, type PriceRow } from "@/lib/data";
import { CAT_EVENT } from "./Services";

type SortKey = "name" | "min" | "hours";

export default function PriceTable() {
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<SortKey | null>(null);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    const on = (e: Event) => setCat((e as CustomEvent<string>).detail);
    window.addEventListener(CAT_EVENT, on);
    return () => window.removeEventListener(CAT_EVENT, on);
  }, []);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    let list: PriceRow[] = PRICES.filter(
      (p) => (cat === "all" || p.cat === cat) && (!s || `${p.name} ${p.note} ${catName(p.cat)}`.toLowerCase().includes(s))
    );
    if (sort) {
      list = [...list].sort((a, b) =>
        (sort === "name" ? a.name.localeCompare(b.name) : a[sort] - b[sort]) * dir
      );
    }
    return list;
  }, [cat, q, sort, dir]);

  const toggleSort = (k: SortKey) => {
    if (sort === k) setDir((d) => -d);
    else { setSort(k); setDir(1); }
  };
  const ind = (k: SortKey) => (sort === k ? (dir > 0 ? "↑" : "↓") : "↕");
  const chips = [{ id: "all", name: "Barchasi" }, ...CATS];

  return (
    <div className="price-shell reveal">
      <div className="toolbar">
        <div className="chips">
          {chips.map((c) => (
            <button key={c.id} className={`chip ${cat === c.id ? "active" : ""}`} onClick={() => setCat(c.id)}>
              {c.name}
              <span className="cnt">{c.id === "all" ? PRICES.length : PRICES.filter((p) => p.cat === c.id).length}</span>
            </button>
          ))}
        </div>
        <label className="search">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input type="search" placeholder="Xizmatni qidiring…" aria-label="Xizmatni qidirish" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th className="sortable" onClick={() => toggleSort("name")}>Xizmat <span className="sort-ind">{ind("name")}</span></th>
              <th>Toifa</th>
              <th className="sortable" onClick={() => toggleSort("min")}>Narx (so&apos;m) <span className="sort-ind">{ind("min")}</span></th>
              <th className="sortable" onClick={() => toggleSort("hours")}>Muddat <span className="sort-ind">{ind("hours")}</span></th>
              <th>Kafolat</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.cat + p.name}>
                <td className="svc-name">
                  <b>{p.name}{p.popular && <span className="hot-tag">Ommabop</span>}</b>
                  <small>{p.note}</small>
                </td>
                <td><span className="cat-badge">{catName(p.cat)}</span></td>
                <td className="price">{fmt(p.min)} <span className="to">— {fmt(p.max)}</span></td>
                <td><span className={`time ${p.hours >= 24 ? "slow" : ""}`}><i />{fmtTime(p.hours)}</span></td>
                <td className="warr">{fmtWarr(p.warranty)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="empty" style={{ display: rows.length ? "none" : "block" }}>
          Hech narsa topilmadi. Boshqa so&apos;z bilan qidirib ko&apos;ring 🔌
        </div>
      </div>
      <div className="table-foot">
        <span>Ko&apos;rsatilmoqda: {rows.length} / {PRICES.length} xizmat</span>
        <span>* Narxlar 2026-yil dekabr holatiga ko&apos;ra. QQS kiritilgan.</span>
      </div>
    </div>
  );
}
