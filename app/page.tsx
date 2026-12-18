import Link from "next/link";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PriceTable from "@/components/PriceTable";
import Calculator from "@/components/Calculator";
import Faq from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
import MasterCard from "@/components/MasterCard";
import { MAIN_ADDRESS, MASTERS } from "@/lib/data";

const MARQ = ["Smartfon", "Noutbuk", "Televizor", "Planshet", "Kompyuter", "PlayStation", "Kir yuvish mashinasi", "Quloqchin", "Mikroto'lqinli pech", "Kolonka"];

function SecHead({ num, title, text }: { num: string; title: string; text: string }) {
  return (
    <div className="sec-head reveal">
      <div><span className="sec-num">{num}</span><h2>{title}</h2></div>
      <p>{text}</p>
    </div>
  );
}

export default function Home() {
  const topMasters = [...MASTERS].sort((a, b) => b.rating - a.rating || b.jobs - a.jobs).slice(0, 3);
  return (
    <main>
      <Hero />

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">{[...MARQ, ...MARQ].map((w, i) => <span key={i}>{w}</span>)}</div>
      </div>

      <section id="xizmatlar" className="wrap">
        <SecHead num="01 / Xizmatlar" title="Nima ta'mirlaymiz?" text="Kichik vintdan tortib ona plata darajasidagi kavsharlashgacha — barcha ishlar sertifikatlangan ustalar tomonidan bajariladi." />
        <Services />
      </section>

      <section id="narxlar" className="wrap">
        <SecHead num="02 / Narxlar jadvali" title="Xizmatlar va narxlar" text="Narxlar ehtiyot qism bilan birga ko'rsatilgan. Aniq summa bepul diagnostikadan so'ng kelishiladi — yashirin to'lovlarsiz." />
        <PriceTable />
      </section>

      <section id="kalkulyator" className="wrap">
        <SecHead num="03 / Kalkulyator" title="Narxni oldindan bilib oling" text="Qurilma va nosozlikni tanlang — taxminiy narx va muddat darhol hisoblanadi." />
        <Calculator />
      </section>

      <section id="ustalar" className="wrap">
        <SecHead num="04 / Ustalar" title="Qurilmangiz kimning qo'lida?" text="Samarqand viloyatining 4 ta hududida ishlaymiz. Har bir usta o'z yo'nalishi bo'yicha mutaxassis — profilini ko'ring va o'zingizga yaqinini tanlang." />
        <div className="masters">{topMasters.map((m) => <MasterCard key={m.slug} m={m} />)}</div>
        <div style={{ textAlign: "center", marginTop: 30 }} className="reveal">
          <Link href="/ustalar" className="btn">Barcha {MASTERS.length} ta usta <span className="arrow">→</span></Link>
        </div>
      </section>

      <section id="jarayon" className="wrap">
        <SecHead num="05 / Jarayon" title="Ta'mir qanday kechadi" text="To'rt oddiy qadam. Har bir bosqich haqida SMS orqali xabar beramiz." />
        <div className="process reveal">
          <div className="step"><span className="dur">5 daq</span><div className="step-n">01</div><h3>Qabul</h3><p>Ariza qoldiring yoki qurilmani olib keling — Samarqand shahri bo&apos;ylab kuryer bepul.</p></div>
          <div className="step"><span className="dur">30 daq</span><div className="step-n">02</div><h3>Diagnostika</h3><p>Uskunalar yordamida nosozlik aniqlanadi va aniq narx aytiladi.</p></div>
          <div className="step"><span className="dur">1–48 soat</span><div className="step-n">03</div><h3>Ta&apos;mir</h3><p>Original yoki yuqori sifatli ehtiyot qismlar bilan ta&apos;mirlanadi.</p></div>
          <div className="step"><span className="dur">∞</span><div className="step-n">04</div><h3>Kafolat</h3><p>Sinovdan o&apos;tkazilib topshiriladi, yozma kafolat taloni beriladi.</p></div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="perks">
          <div className="perk reveal"><div className="big-n">0<em> so&apos;m</em></div><h4>Bepul diagnostika</h4><p>Ta&apos;mirdan voz kechsangiz ham diagnostika uchun pul olmaymiz.</p></div>
          <div className="perk reveal"><div className="big-n">180<em> kun</em></div><h4>Uzoq kafolat</h4><p>Almashtirilgan ehtiyot qismlarga 6 oygacha rasmiy kafolat.</p></div>
          <div className="perk reveal"><div className="big-n">98<em>%</em></div><h4>Mamnun mijozlar</h4><p>12 000 dan ortiq mijoz bizni do&apos;stlariga tavsiya qilgan.</p></div>
        </div>
      </section>

      <section id="faq" className="wrap">
        <div className="faq-grid">
          <div className="reveal">
            <span className="sec-num">06 / Savollar</span>
            <h2>Ko&apos;p beriladigan savollar</h2>
            <p style={{ color: "var(--ink-2)", marginTop: 16, maxWidth: 340 }}>Javob topa olmadingizmi? Bizga yozing — 10 daqiqa ichida javob beramiz.</p>
          </div>
          <Faq />
        </div>
      </section>

      <section id="aloqa" className="wrap">
        <div className="contact reveal">
          <div style={{ position: "relative" }}>
            <span className="sec-num">07 / Aloqa</span>
            <h2>Qurilmangiz <span>qayta ishlashga</span> tayyormi?</h2>
            <p className="l">Ariza qoldiring — u bir zumda ustaxonamiz Telegram kanaliga tushadi va usta 15 daqiqa ichida qo&apos;ng&apos;iroq qiladi.</p>
            <div className="contact-info">
              <div><i>Telefon</i><span>+998 90 000 00 00</span></div>
              <div><i>Manzil</i><span>{MAIN_ADDRESS}</span></div>
              <div><i>Filiallar</i><span>Kattaqo&apos;rg&apos;on · Urgut · Pastdarg&apos;om</span></div>
              <div><i>Ish vaqti</i><span>Har kuni · 09:00–21:00</span></div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
