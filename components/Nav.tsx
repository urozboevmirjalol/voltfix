import Link from "next/link";

export function LogoMark() {
  return (
    <span className="logo-mark">
      <svg viewBox="0 0 32 32"><path d="M18 4 8 18h7l-2 10 11-15h-7z" fill="#d4ff3a" /></svg>
    </span>
  );
}

export default function Nav() {
  return (
    <header className="nav wrap">
      <div className="nav-inner">
        <Link href="/" className="logo"><LogoMark /> VoltFix</Link>
        <nav className="nav-links">
          <Link href="/#xizmatlar">Xizmatlar</Link>
          <Link href="/#narxlar">Narxlar</Link>
          <Link href="/#kalkulyator">Kalkulyator</Link>
          <Link href="/ustalar">Ustalar</Link>
          <Link href="/#faq">Savollar</Link>
        </nav>
        <Link href="/#aloqa" className="btn">Ariza qoldirish <span className="arrow">→</span></Link>
      </div>
    </header>
  );
}
