export default function Footer() {
  return (
    <footer className="wrap">
      <div className="foot-big">Volt<span>Fix</span></div>
      <div className="foot-row">
        <div className="author">
          <div className="author-av">RA</div>
          <div><small>Muallif</small><b>Rasulov Akbar</b></div>
        </div>
        <span>Elektron texnika ta&apos;miri: xizmatlar va narxlar jadvali</span>
        <span className="mono" style={{ fontSize: 13 }}>© {new Date().getFullYear()} · Barcha huquqlar himoyalangan</span>
      </div>
    </footer>
  );
}
