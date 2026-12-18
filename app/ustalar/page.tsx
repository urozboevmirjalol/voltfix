import type { Metadata } from "next";
import Link from "next/link";
import MastersGrid from "@/components/MastersGrid";
import { MASTERS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ustalar",
  description: "VoltFix ustaxonasi ustalari: tajriba, reyting, mutaxassislik va mijozlar sharhlari.",
};

export default function MastersPage() {
  const total = MASTERS.reduce((a, m) => a + m.jobs, 0);
  const avg = MASTERS.reduce((a, m) => a + m.rating, 0) / MASTERS.length;
  return (
    <main className="wrap">
      <div className="page-head">
        <div className="crumbs"><Link href="/">Bosh sahifa</Link> / <span>Ustalar</span></div>
        <h1 style={{ marginBottom: 14 }}>Bizning <span className="hl">ustalar</span></h1>
        <p className="lead">
          {MASTERS.length} nafar mutaxassis, jami {total.toLocaleString("ru-RU").replace(/\u00a0/g, " ")}+ ta&apos;mir va o&apos;rtacha
          ★ {avg.toFixed(1)} reyting. Samarqand viloyati bo&apos;ylab 4 ta hudud — o&apos;zingizga yaqin filial va mos ustani tanlang.
        </p>
      </div>
      <MastersGrid />
      <div style={{ height: 80 }} />
    </main>
  );
}
