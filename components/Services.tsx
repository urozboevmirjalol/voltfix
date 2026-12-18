"use client";
import Link from "next/link";
import Icon from "./Icon";
import { CATS, PRICES, fmt, type CatId } from "@/lib/data";

export const CAT_EVENT = "vf:cat";

export default function Services() {
  const pick = (id: CatId) => {
    window.dispatchEvent(new CustomEvent(CAT_EVENT, { detail: id }));
    document.getElementById("narxlar")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="services">
      {CATS.map((c) => {
        const items = PRICES.filter((p) => p.cat === c.id);
        const min = Math.min(...items.map((p) => p.min));
        return (
          <article key={c.id} className={`svc reveal ${c.big ? "big" : ""}`} onClick={() => pick(c.id)}>
            <div className="svc-ico"><Icon name={c.id} /></div>
            <div>
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <div className="from"><span>{items.length} xizmat</span><b>{fmt(min)} so&apos;mdan →</b></div>
            </div>
          </article>
        );
      })}
      <Link href="/#aloqa" className="svc big cta reveal">
        <div className="svc-ico"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></div>
        <div>
          <h3>Ro&apos;yxatda yo&apos;qmi?</h3>
          <p>Deyarli har qanday elektron qurilmani ko&apos;rib chiqamiz. Muammoni yozing — narxni aytamiz.</p>
          <div className="from"><span>Individual baholash</span><b>Ariza qoldirish →</b></div>
        </div>
      </Link>
    </div>
  );
}
