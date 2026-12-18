"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { fmt } from "@/lib/data";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600);
      setV(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  const done = v >= to;
  return <b>{fmt(v)}{done && to > 1000 ? "+" : ""}{suffix}</b>;
}

export default function Hero() {
  const waveRef = useRef<SVGPathElement>(null);
  const [volt, setVolt] = useState("3.87");

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ph = 0, raf = 0;
    const draw = () => {
      ph += 0.06;
      let d = "M0 30";
      for (let x = 0; x <= 300; x += 4) {
        const y = 30 + Math.sin(x / 18 + ph) * 14 * Math.sin(x / 90 + ph * 0.3) + Math.sin(x / 5 + ph * 2) * 2;
        d += ` L${x} ${y.toFixed(1)}`;
      }
      waveRef.current?.setAttribute("d", d);
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    draw();
    const id = setInterval(() => setVolt((3.8 + Math.random() * 0.15).toFixed(2)), 900);
    return () => { cancelAnimationFrame(raf); clearInterval(id); };
  }, []);

  return (
    <section className="hero wrap" style={{ paddingBottom: 30 }}>
      <div>
        <span className="tag"><span className="dot" /> Ustaxona hozir ochiq · 09:00–21:00</span>
        <h1>Elektron texnika <span className="hl">ta&apos;miri</span> <span className="outline">aniq</span> narxlarda.</h1>
        <p className="lead">
          Smartfon, noutbuk, televizor va maishiy texnikani tez diagnostika qilamiz, shaffof narxlar jadvali
          asosida ta&apos;mirlaymiz va har bir ishga kafolat beramiz.
        </p>
        <div className="hero-cta">
          <Link href="/#narxlar" className="btn">Narxlar jadvali <span className="arrow">→</span></Link>
          <Link href="/#kalkulyator" className="btn volt">Narxni hisoblash</Link>
        </div>
        <div className="hero-meta">
          <div><Counter to={12400} /><span>ta&apos;mirlangan qurilma</span></div>
          <div><Counter to={30} suffix=" daq" /><span>bepul diagnostika</span></div>
          <div><Counter to={180} suffix=" kun" /><span>gacha kafolat</span></div>
        </div>
      </div>

      <div className="device" aria-hidden="true">
        <div className="sticker">BEPUL<br />diagnostika</div>
        <div className="device-top"><span>VF-DIAG · v2.6</span><span>● REC</span></div>
        <div className="screen">
          <div className="mono" style={{ fontSize: 11, color: "#9a988f", marginBottom: 8 }}>KUCHLANISH / BATAREYA</div>
          <div className="readout"><span>{volt}</span><small>V</small></div>
          <svg className="wave" viewBox="0 0 300 60" preserveAspectRatio="none"><path ref={waveRef} d="M0 30 L300 30" /></svg>
        </div>
        <ul className="diag-list">
          <li><span>Ekran moduli</span><span className="warn">✕ shikast</span></li>
          <li><span>Zaryad porti</span><span className="ok">✓ ishlaydi</span></li>
          <li><span>Ona plata</span><span className="ok">✓ ishlaydi</span></li>
          <li><span>Batareya sig&apos;imi</span><span className="warn">71%</span></li>
        </ul>
        <div className="knobs"><div className="knob"><i /></div><div className="knob"><i /></div><div className="knob"><i /></div></div>
      </div>
    </section>
  );
}
