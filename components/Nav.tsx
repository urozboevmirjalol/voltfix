"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function LogoMark() {
  return (
    <span className="logo-mark">
      <svg viewBox="0 0 32 32"><path d="M18 4 8 18h7l-2 10 11-15h-7z" fill="#d4ff3a" /></svg>
    </span>
  );
}

const LINKS = [
  { href: "/#xizmatlar", label: "Xizmatlar", n: "01" },
  { href: "/#narxlar", label: "Narxlar", n: "02" },
  { href: "/#kalkulyator", label: "Kalkulyator", n: "03" },
  { href: "/ustalar", label: "Ustalar", n: "04" },
  { href: "/#faq", label: "Savollar", n: "05" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 860 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="nav wrap">
      <div className="nav-inner">
        <Link href="/" className="logo" onClick={close}><LogoMark /> VoltFix</Link>
        <nav className="nav-links">
          {LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <div className="nav-right">
          <Link href="/#aloqa" className="btn nav-cta" onClick={close}>Ariza qoldirish <span className="arrow">→</span></Link>
          <button
            className={`burger ${open ? "open" : ""}`}
            aria-label={open ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </div>
      <nav id="mobile-menu" className={`mobile-menu ${open ? "open" : ""}`}>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={close}>{l.label}<span>{l.n}</span></Link>
        ))}
        <Link href="/#aloqa" className="btn" onClick={close}>Ariza qoldirish <span className="arrow">→</span></Link>
      </nav>
    </header>
  );
}
