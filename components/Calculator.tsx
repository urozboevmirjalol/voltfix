"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { CALC, fmt, type CalcDev } from "@/lib/data";

export const PREFILL_EVENT = "vf:prefill";
export type Prefill = { device?: string; message?: string; master?: string };

const SPEEDS = [
  { k: 1, label: "Oddiy" },
  { k: 1.3, label: "Tezkor (+30%)" },
  { k: 1.6, label: "Shu kuni (+60%)" },
];

export default function Calculator() {
  const [dev, setDev] = useState<CalcDev>("phone");
  const [sel, setSel] = useState<Set<number>>(new Set([0]));
  const [k, setK] = useState(1);
  const [shown, setShown] = useState(0);
  const shownRef = useRef(0);

  const items = [...sel].sort().map((i) => CALC[dev].opts[i]);
  const sum = items.reduce((a, [, p]) => a + p, 0);
  const disc = items.length >= 2 ? 0.1 : 0;
  const total = sum * (1 - disc) * k;

  useEffect(() => {
    const start = shownRef.current, t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 500);
      const v = start + (total - start) * (1 - Math.pow(1 - p, 3));
      shownRef.current = v; setShown(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [total]);

  const toggle = (i: number) => setSel((s) => {
    const n = new Set(s);
    if (n.has(i)) n.delete(i); else n.add(i);
    return n;
  });

  const days = k >= 1.6 ? "Bugunoq tayyor" : k > 1 ? "Muddat: 1 kun" : `Muddat: ${Math.max(1, items.length)}–${items.length + 2} kun`;

  const book = () => {
    const msg = items.length
      ? `${items.map(([n]) => n).join(", ")}. Kalkulyator bo'yicha taxminiy narx: ${fmt(total)} so'm (${SPEEDS.find((s) => s.k === k)?.label}).`
      : "";
    window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: { device: CALC[dev].device, message: msg } }));
  };

  return (
    <div className="calc reveal">
      <div className="calc-panel">
        <span className="calc-step">1 — Qurilma turi</span>
        <div className="dev-pick">
          {(Object.keys(CALC) as CalcDev[]).map((d) => (
            <button key={d} className={d === dev ? "active" : ""} onClick={() => { setDev(d); setSel(new Set()); }}>
              <Icon name={d} />{CALC[d].label}
            </button>
          ))}
        </div>
        <span className="calc-step">2 — Nosozliklar</span>
        <div className="opt-list">
          {CALC[dev].opts.map(([n, p], i) => (
            <div key={n} className={`opt ${sel.has(i) ? "on" : ""}`} role="checkbox" aria-checked={sel.has(i)} tabIndex={0}
              onClick={() => toggle(i)} onKeyDown={(e) => (e.key === " " || e.key === "Enter") && (e.preventDefault(), toggle(i))}>
              <span className="lbl"><span className="box" />{n}</span><span className="p">~{fmt(p)}</span>
            </div>
          ))}
        </div>
        <span className="calc-step">3 — Tezlik</span>
        <div className="seg">
          {SPEEDS.map((s) => (
            <button key={s.k} className={k === s.k ? "active" : ""} onClick={() => setK(s.k)}>{s.label}</button>
          ))}
        </div>
      </div>
      <div className="result">
        <div style={{ position: "relative" }}>
          <h3>Taxminiy narx</h3>
          <div className="total">{fmt(shown)} so&apos;m</div>
          <div className="total-sub">{items.length ? `${days} · ${CALC[dev].label}` : "Nosozlikni tanlang"}</div>
          <ul className="res-lines">
            {items.map(([n, p]) => <li key={n}><span>{n}</span><span>{fmt(p)}</span></li>)}
            {disc > 0 && <li><span>Kompleks chegirma −10%</span><span>−{fmt(sum * disc)}</span></li>}
            {k > 1 && <li><span>Tezkorlik ustamasi</span><span>×{k}</span></li>}
            {!items.length && <li style={{ border: "none", opacity: 0.6 }}><span>Hali hech narsa tanlanmadi</span><span /></li>}
          </ul>
        </div>
        <div style={{ position: "relative" }}>
          <a href="#aloqa" className="btn" onClick={book}>Shu narxda yozilish <span className="arrow">→</span></a>
          <p className="res-note">Yakuniy narx diagnostikadan so&apos;ng tasdiqlanadi. Rozilik bo&apos;lmasa — diagnostika bepul.</p>
        </div>
      </div>
    </div>
  );
}
