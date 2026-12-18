import { NextResponse } from "next/server";
import { masterBySlug } from "@/lib/data";

export const runtime = "nodejs";

// Android ilova (Capacitor WebView) shu manbalardan so'rov yuboradi
const APP_ORIGINS = ["https://localhost", "http://localhost", "capacitor://localhost"];
function cors(req: Request): Record<string, string> {
  const origin = req.headers.get("origin") || "";
  if (!APP_ORIGINS.includes(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}
export function OPTIONS(req: Request) {
  return new Response(null, { status: 204, headers: cors(req) });
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Oddiy spam himoyasi: bitta IP'dan 1 daqiqada 3 tadan ko'p ariza qabul qilinmaydi
// (serverless muhitda har bir instansiya uchun alohida ishlaydi).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 3;
}

export async function POST(req: Request) {
  const res = await handle(req);
  for (const [k, v] of Object.entries(cors(req))) res.headers.set(k, v);
  return res;
}

async function handle(req: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Noto'g'ri so'rov." }, { status: 400 });
  }

  // Honeypot: botlar yashirin maydonni to'ldiradi — jimgina "ok" qaytaramiz
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 60);
  const phone = str(body.phone, 20);
  const device = str(body.device, 40);
  const message = str(body.message, 1000);
  const master = masterBySlug(str(body.master, 60));

  if (name.length < 2) return NextResponse.json({ ok: false, error: "Ismingizni kiriting." }, { status: 400 });
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15)
    return NextResponse.json({ ok: false, error: "Telefon raqamini to'g'ri kiriting." }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip))
    return NextResponse.json({ ok: false, error: "Juda ko'p so'rov. Bir daqiqadan so'ng urinib ko'ring." }, { status: 429 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("TELEGRAM_BOT_TOKEN yoki TELEGRAM_CHAT_ID sozlanmagan");
    return NextResponse.json({ ok: false, error: "Server sozlanmagan: Telegram bot ulanmagan." }, { status: 500 });
  }

  const time = new Date().toLocaleString("uz-UZ", { timeZone: "Asia/Tashkent", dateStyle: "short", timeStyle: "short" });
  const tel = "+" + digits;
  const text = [
    "⚡ <b>Yangi ariza — VoltFix</b>",
    "",
    `👤 <b>Ism:</b> ${esc(name)}`,
    `📞 <b>Telefon:</b> <a href="tel:${tel}">${esc(phone)}</a>`,
    `🔧 <b>Qurilma:</b> ${esc(device || "—")}`,
    `🧑‍🔧 <b>Usta:</b> ${master ? esc(master.name) : "Navbatchi usta"}`,
    ...(master ? [`📍 <b>Filial:</b> ${esc(master.address)}`] : []),
    "",
    `📝 <b>Muammo:</b>\n${message ? esc(message) : "—"}`,
    "",
    `🕒 ${esc(time)}`,
    `#ariza${master ? " #" + master.slug.replace(/-/g, "_") : ""}`,
  ].join("\n");

  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true }),
      cache: "no-store",
    });
    const data = await tg.json().catch(() => ({}));
    if (!tg.ok || !data.ok) {
      console.error("Telegram xatosi:", data?.description || tg.status);
      return NextResponse.json({ ok: false, error: "Arizani yuborib bo'lmadi. Keyinroq urinib ko'ring." }, { status: 502 });
    }
  } catch (e) {
    console.error("Telegram'ga ulanishda xato:", e);
    return NextResponse.json({ ok: false, error: "Arizani yuborib bo'lmadi. Keyinroq urinib ko'ring." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
