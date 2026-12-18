import Link from "next/link";
import { STATUS_LABEL, catName, initials, type Master } from "@/lib/data";

export function Avatar({ m, xl = false }: { m: Master; xl?: boolean }) {
  return (
    <div className={`avatar ${xl ? "xl" : ""}`} style={{ background: m.color }} aria-hidden="true">
      <span>{initials(m.name)}</span>
    </div>
  );
}

export function Status({ s }: { s: Master["status"] }) {
  return <span className={`status ${s}`}><i />{STATUS_LABEL[s]}</span>;
}

export default function MasterCard({ m }: { m: Master }) {
  return (
    <Link href={`/ustalar/${m.slug}`} className="master reveal">
      <div className="m-top">
        <Avatar m={m} />
        <div>
          <div className="m-name">{m.name}</div>
          <div className="m-role">{m.role}</div>
          <div style={{ marginTop: 6 }}><Status s={m.status} /></div>
        </div>
      </div>
      <div className="m-stats">
        <div><b>★ {m.rating.toFixed(1)}</b><small>reyting</small></div>
        <div><b>{m.years} yil</b><small>tajriba</small></div>
        <div><b>{(m.jobs / 1000).toFixed(1)}k</b><small>ta&apos;mir</small></div>
      </div>
      <div className="m-tags">{m.cats.map((c) => <span key={c}>{catName(c)}</span>)}</div>
      <div className="m-foot"><span>Profilni ko&apos;rish</span><span className="arrow">→</span></div>
    </Link>
  );
}
