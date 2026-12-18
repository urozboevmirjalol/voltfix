import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MasterCard, { Avatar, PinIcon, Status, mapUrl } from "@/components/MasterCard";
import { MASTERS, catName, fmt, masterBySlug } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return MASTERS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = masterBySlug((await params).slug);
  return m ? { title: `${m.name} — ${m.role}`, description: m.bio } : {};
}

const stars = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);

export default async function MasterPage({ params }: Props) {
  const m = masterBySlug((await params).slug);
  if (!m) notFound();
  const others = MASTERS.filter((x) => x.slug !== m.slug && x.cats.some((c) => m.cats.includes(c))).slice(0, 3);

  return (
    <main className="wrap">
      <div className="profile">
        <aside className="profile-card">
          <Avatar m={m} xl />
          <Status s={m.status} />
          <div className="info-row"><span>Reyting</span><b>★ {m.rating.toFixed(1)}</b></div>
          <div className="info-row"><span>Tajriba</span><b>{m.years} yil</b></div>
          <div className="info-row"><span>Bajarilgan ta&apos;mir</span><b>{fmt(m.jobs)}</b></div>
          <div className="info-row"><span>Ish vaqti</span><b style={{ textAlign: "right" }}>{m.schedule}</b></div>
          <div className="addr-box">
            <div className="m-addr"><PinIcon /><span><b>{m.address}</b><br /><small>{m.landmark}</small></span></div>
            <a href={mapUrl(m.address)} target="_blank" rel="noopener noreferrer" className="map-link">Xaritada ochish ↗</a>
          </div>
          <Link href={`/?usta=${m.slug}#aloqa`} className="btn volt" style={{ justifyContent: "center" }}>
            Shu ustaga yozilish <span className="arrow">→</span>
          </Link>
        </aside>

        <div>
          <div className="crumbs"><Link href="/">Bosh sahifa</Link> / <Link href="/ustalar">Ustalar</Link> / <span>{m.name}</span></div>
          <h1>{m.name}</h1>
          <p className="lead" style={{ fontWeight: 600, color: "var(--ink)" }}>{m.role}</p>
          <div className="m-tags" style={{ marginTop: 14 }}>{m.cats.map((c) => <span key={c}>{catName(c)}</span>)}</div>
          <blockquote className="quote">“{m.quote}”</blockquote>
          <p className="lead">{m.bio}</p>

          <div className="block">
            <h3>Ko&apos;nikmalar</h3>
            <ul className="skill-list">{m.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>

          <div className="block">
            <h3>Sertifikat va ta&apos;lim</h3>
            <div className="m-tags">{m.certs.map((c) => <span key={c}>🎓 {c}</span>)}</div>
          </div>

          <div className="block">
            <h3>Mijozlar sharhlari · {m.reviews.length}</h3>
            {m.reviews.map((r) => (
              <div key={r.author + r.date} className="review">
                <div className="review-top">
                  <b>{r.author} <span style={{ fontWeight: 400, color: "var(--ink-2)" }}>· {r.device}</span></b>
                  <span><span className="stars">{stars(r.rating)}</span> <span className="mono" style={{ fontSize: 12, color: "var(--ink-2)" }}>{r.date}</span></span>
                </div>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section style={{ paddingTop: 40 }}>
          <div className="sec-head"><div><span className="sec-num">Shu yo&apos;nalishda</span><h2>Boshqa ustalar</h2></div></div>
          <div className="masters">{others.map((o) => <MasterCard key={o.slug} m={o} />)}</div>
        </section>
      )}
    </main>
  );
}
