"use client";
import { useEffect, useState } from "react";
import { DEVICES, MASTERS } from "@/lib/data";
import { PREFILL_EVENT, type Prefill } from "./Calculator";

// Android ilovada (statik build) ariza sayt API'siga yuboriladi
const API_BASE = (process.env.NEXT_PUBLIC_API_BASE || "").replace(/\/$/, "");
const IS_APP = process.env.NEXT_PUBLIC_MOBILE === "1";
const CAN_SEND = !IS_APP || !!API_BASE;
export const SHOP_PHONE = "+998900000000";

type State = { kind: "idle" | "sending" | "ok" | "err"; text?: string };

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [device, setDevice] = useState(DEVICES[0]);
  const [master, setMaster] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [st, setSt] = useState<State>({ kind: "idle" });
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    // /?usta=slug#aloqa — usta sahifasidan kelganda
    const slug = new URLSearchParams(window.location.search).get("usta");
    if (slug && MASTERS.some((m) => m.slug === slug)) setMaster(slug);

    const on = (e: Event) => {
      const d = (e as CustomEvent<Prefill>).detail;
      if (d.device) setDevice(d.device);
      if (d.message !== undefined) setMessage(d.message);
      if (d.master !== undefined) setMaster(d.master);
    };
    window.addEventListener(PREFILL_EVENT, on);
    return () => window.removeEventListener(PREFILL_EVENT, on);
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!CAN_SEND) { window.location.href = `tel:${SHOP_PHONE}`; return; }
    setSt({ kind: "sending", text: "Yuborilmoqda…" });
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, device, master, message, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Xatolik yuz berdi. Qayta urinib ko'ring.");
      setSt({ kind: "ok", text: "Ariza qabul qilindi ✓" });
      setToast(`Rahmat, ${name.trim()}! Usta tez orada bog'lanadi.`);
      setTimeout(() => setToast(null), 3500);
      setName(""); setPhone("+998 "); setMessage(""); setMaster("");
    } catch (err) {
      const offline = typeof navigator !== "undefined" && !navigator.onLine;
      setSt({ kind: "err", text: offline ? "Internet aloqasi yo'q. Ulanib, qayta urinib ko'ring." : err instanceof Error && err.message !== "Failed to fetch" ? err.message : "Server bilan bog'lanib bo'lmadi. Qayta urinib ko'ring." });
    }
  }

  return (
    <>
      <form onSubmit={submit} noValidate={false}>
        <div className="row2">
          <div className="field"><label htmlFor="fn">Ismingiz</label>
            <input id="fn" required minLength={2} maxLength={60} placeholder="Ism" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="field"><label htmlFor="fp">Telefon</label>
            <input id="fp" required type="tel" inputMode="tel" placeholder="+998 __ ___ __ __" pattern="[+0-9 ()\-]{9,20}"
              value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
        </div>
        <div className="row2">
          <div className="field"><label htmlFor="fd">Qurilma</label>
            <select id="fd" value={device} onChange={(e) => setDevice(e.target.value)}>
              {DEVICES.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="field"><label htmlFor="fu">Usta (ixtiyoriy)</label>
            <select id="fu" value={master} onChange={(e) => setMaster(e.target.value)}>
              <option value="">Farqi yo&apos;q — navbatchi usta</option>
              {MASTERS.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}
            </select>
          </div>
        </div>
        <div className="field"><label htmlFor="fm">Muammo tavsifi</label>
          <textarea id="fm" maxLength={1000} placeholder="Masalan: ekran yorilgan, sensor ishlamayapti" value={message} onChange={(e) => setMessage(e.target.value)} />
        </div>
        <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
        <button className="btn volt" type="submit" disabled={st.kind === "sending"}>
          {st.kind === "sending" ? "Yuborilmoqda…" : CAN_SEND ? "Arizani yuborish" : "Qo'ng'iroq qilish"} <span className="arrow">→</span>
        </button>
        {IS_APP && <a href={`tel:${SHOP_PHONE}`} className="map-link" style={{ color: "#b9b7ae", textAlign: "center" }}>yoki to&apos;g&apos;ridan-to&apos;g&apos;ri qo&apos;ng&apos;iroq qiling: +998 90 000 00 00</a>}
        <div className={`form-status ${st.kind}`} role="status">{st.kind !== "idle" && st.kind !== "sending" ? st.text : ""}</div>
      </form>
      <div className={`toast ${toast ? "show" : ""}`}><span style={{ color: "var(--volt)" }}>⚡</span><span>{toast}</span></div>
    </>
  );
}
