# VoltFix — Elektron texnika ta'miri: xizmatlar va narxlar jadvali

Zamonaviy, minimalist va kreativ uslubdagi ta'mir ustaxonasi sayti. **Next.js 16** (App Router) + TypeScript.

**Muallif:** Rasulov Akbar

## Imkoniyatlar

- **Bosh sahifa**: jonli "diagnostika" paneli, xizmatlar, interaktiv narxlar jadvali (filtr, qidiruv, saralash), narx kalkulyatori, ta'mir jarayoni, FAQ, ariza formasi
- **Ustalar** (`/ustalar`): Samarqand viloyatidagi 6 ta usta (Samarqand sh., Kattaqo'rg'on, Urgut, Pastdarg'om), hudud va yo'nalish bo'yicha filtr
- **Usta profili** (`/ustalar/[slug]`): manzil va xaritada ochish, reyting, tajriba, ko'nikmalar, sertifikatlar, mijozlar sharhlari, "Shu ustaga yozilish" tugmasi
- **Ariza → Telegram**: forma `/api/contact` orqali Telegram bot yordamida kanalga xabar yuboradi (bot tokeni serverda yashirin turadi)
- Kalkulyatordagi "Shu narxda yozilish" tugmasi formani avtomatik to'ldiradi
- Spam himoyasi: honeypot maydon + IP bo'yicha cheklov (1 daqiqada 3 ta ariza)

> ⚠️ Ustalar, sharhlar, telefon raqami, manzil va narxlar — **namuna (to'qima) ma'lumotlar**. Ular `lib/data.ts` faylida turadi, haqiqiy ma'lumotlar bilan almashtiring.

## Loyiha tuzilmasi

```
app/
  page.tsx              bosh sahifa
  ustalar/page.tsx      ustalar ro'yxati
  ustalar/[slug]/       usta profili
  api/contact/route.ts  ariza → Telegram
  globals.css           butun dizayn
components/             UI komponentlar
lib/data.ts             xizmatlar, narxlar, ustalar, FAQ
```

## Lokal ishga tushirish

```bash
npm install
cp .env.example .env.local   # va qiymatlarni to'ldiring
npm run dev                  # http://localhost:3000
```

## Telegram botni sozlash

1. Telegram'da **@BotFather** → `/newbot` → bot nomini kiriting → **tokenni** oling.
2. Telegram kanal yarating (masalan, "VoltFix arizalar").
3. Kanal sozlamalari → **Administratorlar** → botni qo'shing ("Xabar yuborish" huquqi bilan).
4. `TELEGRAM_CHAT_ID`:
   - ochiq kanal bo'lsa: `@kanal_username`
   - yopiq kanal bo'lsa: `-100…` bilan boshlanadigan ID (kanalga biror xabar yozing va uni **@getidsbot** / **@userinfobot** ga forward qiling).
5. `.env.local` (lokal) yoki Vercel → **Settings → Environment Variables** ga yozing:

```
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHAT_ID=...
```

## Vercel'ga joylash

1. Repozitoriyni GitHub'ga yuklang.
2. [vercel.com/new](https://vercel.com/new) → repozitoriyni import qiling (Framework: Next.js avtomatik aniqlanadi).
3. Environment Variables bo'limiga `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` ni qo'shing → **Deploy**.

## Android ilova (APK)

Ilova [Capacitor](https://capacitorjs.com) yordamida yig'iladi: sayt ilova ichiga statik holda joylanadi (narxlar, kalkulyator, ustalar internetsiz ham ochiladi), ariza esa saytning `/api/contact` manziliga yuboriladi.

**Talablar:** JDK 17, Android SDK (`ANDROID_HOME`).

```bash
# Vercel'dagi sayt manzilini bering — ilova arizani shu yerga yuboradi
NEXT_PUBLIC_API_BASE=https://sizning-sayt.vercel.app npm run apk
```

PowerShell'da:

```powershell
$env:NEXT_PUBLIC_API_BASE="https://sizning-sayt.vercel.app"; npm run apk
```

Tayyor fayl: `android/app/build/outputs/apk/release/app-release.apk`.

`NEXT_PUBLIC_API_BASE` berilmasa, ilovadagi forma ariza o'rniga telefon raqamiga qo'ng'iroq qiladi.

**Imzolash kaliti:** `mobile-keys/voltfix-release.jks` va parollari `android/keystore.properties` faylida (ikkalasi ham git'ga qo'shilmaydi). Ularni xavfsiz joyda zaxiralang — ilovaning keyingi versiyalarini shu kalit bilan imzolash kerak, aks holda telefondagi eski versiya ustidan o'rnatilmaydi.
