export type CatId = "phone" | "laptop" | "tv" | "tablet" | "pc" | "home" | "game" | "audio";

export const ICONS: Record<CatId, string> = {
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  laptop: '<rect x="4" y="4" width="16" height="11" rx="2"/><path d="M2 19h20"/>',
  tv: '<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8M12 18v3"/>',
  tablet: '<rect x="4" y="2" width="16" height="20" rx="2.5"/><circle cx="12" cy="18" r=".6"/>',
  home: '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="14" r="4"/><path d="M8 6h2"/>',
  pc: '<rect x="3" y="3" width="13" height="11" rx="1.5"/><path d="M7 18h5M9.5 14v4"/><rect x="18" y="5" width="3.5" height="14" rx="1"/>',
  game: '<path d="M6 9h12a4 4 0 0 1 4 4v1a3 3 0 0 1-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 0 1 2 14v-1a4 4 0 0 1 4-4z"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="12" r=".6"/><circle cx="18" cy="13.5" r=".6"/>',
  audio: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',
};

export type Category = { id: CatId; name: string; desc: string; big?: boolean };

export const CATS: Category[] = [
  { id: "phone", name: "Smartfonlar", desc: "Ekran, batareya, kamera, zaryad porti va suvdan keyingi tiklash.", big: true },
  { id: "laptop", name: "Noutbuklar", desc: "Klaviatura, matritsa, sovutish va ona plata ta'miri." },
  { id: "tv", name: "Televizorlar", desc: "Podsvetka, quvvat bloki, T-con plata." },
  { id: "tablet", name: "Planshetlar", desc: "Sensor oyna, batareya, dasturiy tiklash." },
  { id: "pc", name: "Kompyuterlar", desc: "Yig'ish, apgreyd, tozalash, OS o'rnatish." },
  { id: "home", name: "Maishiy texnika", desc: "Kir yuvish mashinasi, mikroto'lqinli pech, changyutgich.", big: true },
  { id: "game", name: "O'yin konsollari", desc: "HDMI port, joystik drift, qizib ketish." },
  { id: "audio", name: "Audio texnika", desc: "Quloqchin, kolonka, kuchaytirgich." },
];

export const catName = (id: string) => CATS.find((c) => c.id === id)?.name ?? "";

export type PriceRow = {
  cat: CatId; name: string; note: string; min: number; max: number; hours: number; warranty: number; popular?: boolean;
};

const r = (cat: CatId, name: string, note: string, min: number, max: number, hours: number, warranty: number, popular = false): PriceRow =>
  ({ cat, name, note, min, max, hours, warranty, popular });

export const PRICES: PriceRow[] = [
  r("phone", "Ekran (displey) almashtirish", "OLED / LCD, original va analog", 350000, 1800000, 2, 180, true),
  r("phone", "Batareya almashtirish", "Sig'imi 80% dan past bo'lsa", 180000, 450000, 1, 180, true),
  r("phone", "Zaryad porti almashtirish", "Type-C / Lightning", 120000, 280000, 1.5, 90),
  r("phone", "Orqa qopqoq (shisha) almashtirish", "Lazer bilan ajratish", 200000, 650000, 3, 90),
  r("phone", "Kamera moduli ta'miri", "Asosiy yoki old kamera", 250000, 900000, 2, 90),
  r("phone", "Suvdan keyin tiklash", "Ultratovush vannasi + diagnostika", 150000, 600000, 24, 30),
  r("phone", "Dasturiy ta'minot / proshivka", "Yangilash, tiklash", 80000, 200000, 1, 30),
  r("laptop", "Matritsa (ekran) almashtirish", "13–17 dyuym", 600000, 2200000, 3, 180, true),
  r("laptop", "Klaviatura almashtirish", "Yoritilgan / oddiy", 250000, 700000, 2, 90),
  r("laptop", "Tozalash va termopasta", "Sovutish tizimini profilaktika", 150000, 250000, 2, 60, true),
  r("laptop", "SSD o'rnatish + OS ko'chirish", "Ma'lumot saqlangan holda", 120000, 200000, 2, 30),
  r("laptop", "Ona plata ta'miri (BGA)", "Kavsharlash, chip almashtirish", 500000, 2500000, 48, 90),
  r("laptop", "Ilmoq (petlya) ta'miri", "Korpus mustahkamlash", 200000, 550000, 6, 90),
  r("tv", "LED podsvetka almashtirish", "32–75 dyuym", 350000, 1400000, 24, 180, true),
  r("tv", "Quvvat bloki ta'miri", "Yoqilmaydi / o'chib qoladi", 250000, 800000, 24, 90),
  r("tv", "T-con / main plata", "Tasvir buzilishi, chiziqlar", 300000, 1200000, 48, 90),
  r("tv", "Smart TV dasturiy tiklash", "Proshivka, ilovalar", 100000, 250000, 2, 30),
  r("tablet", "Sensor oyna almashtirish", "iPad, Samsung Tab va b.", 300000, 1300000, 3, 90),
  r("tablet", "Batareya almashtirish", "Shishib ketgan batareya", 250000, 600000, 2, 180),
  r("pc", "Kompyuter yig'ish va sozlash", "Komponentlar tekshiruvi bilan", 200000, 400000, 4, 30),
  r("pc", "Viruslarni tozalash + OS", "Windows / Linux o'rnatish", 100000, 200000, 2, 30, true),
  r("pc", "Quvvat bloki (BP) almashtirish", "Ehtiyot qism alohida", 80000, 150000, 1, 90),
  r("home", "Kir yuvish mashinasi ta'miri", "Nasos, podshipnik, modul", 250000, 1500000, 24, 180, true),
  r("home", "Mikroto'lqinli pech ta'miri", "Magnetron, saqlagich", 150000, 600000, 6, 90),
  r("home", "Changyutgich ta'miri", "Dvigatel, kabel", 120000, 450000, 6, 90),
  r("home", "Konditsioner diagnostikasi", "Freon to'ldirish alohida", 150000, 700000, 4, 90),
  r("game", "HDMI port almashtirish", "PS5 / PS4 / Xbox", 300000, 550000, 3, 90, true),
  r("game", "Joystik drift ta'miri", "Stik moduli almashtirish", 120000, 250000, 1, 60),
  r("game", "Tozalash va termopasta", "Shovqin va qizishni kamaytirish", 200000, 350000, 3, 60),
  r("audio", "Quloqchin ta'miri", "Kabel, dinamik, batareya", 90000, 350000, 3, 60),
  r("audio", "Kolonka / kuchaytirgich", "Dinamik va plata ta'miri", 150000, 900000, 24, 90),
];

export type CalcDev = "phone" | "laptop" | "tv" | "home";
export const CALC: Record<CalcDev, { label: string; device: string; opts: [string, number][] }> = {
  phone: { label: "Smartfon", device: "Smartfon", opts: [["Singan ekran", 600000], ["Batareya", 280000], ["Zaryad porti", 180000], ["Kamera", 450000], ["Suvdan tiklash", 350000]] },
  laptop: { label: "Noutbuk", device: "Noutbuk", opts: [["Matritsa", 1100000], ["Klaviatura", 420000], ["Tozalash + termopasta", 200000], ["SSD apgreyd", 160000], ["Ona plata", 1300000]] },
  tv: { label: "Televizor", device: "Televizor", opts: [["Podsvetka", 750000], ["Quvvat bloki", 450000], ["Main plata", 700000], ["Dasturiy tiklash", 160000]] },
  home: { label: "Maishiy", device: "Maishiy texnika", opts: [["Nasos / podshipnik", 650000], ["Elektron modul", 900000], ["Isitish elementi (TEN)", 380000], ["Mikroto'lqinli pech", 320000]] },
};

export const DEVICES = ["Smartfon", "Noutbuk", "Televizor", "Planshet", "Kompyuter", "O'yin konsoli", "Audio texnika", "Maishiy texnika", "Boshqa"];

export const FAQ: [string, string][] = [
  ["Diagnostika haqiqatan ham bepulmi?", "Ha. Ta'mirdan voz kechsangiz ham diagnostika uchun hech qanday to'lov olinmaydi. Odatda 15–30 daqiqa vaqt oladi."],
  ["Ustani o'zim tanlasam bo'ladimi?", "Albatta. \"Ustalar\" bo'limidan kerakli mutaxassisni tanlang va ariza formasida uning ismini belgilang — ariza to'g'ridan-to'g'ri unga yo'naltiriladi."],
  ["Qanday ehtiyot qismlardan foydalanasiz?", "Mijoz tanlovi bo'yicha: original (OEM) yoki yuqori sifatli analog. Narxlar jadvalidagi diapazon aynan shu farqni aks ettiradi."],
  ["Ma'lumotlarim saqlanib qoladimi?", "Aksariyat ta'mirlarda ma'lumotlar saqlanadi. Xavf bo'lsa, oldindan ogohlantiramiz va bepul zaxira nusxa olib beramiz."],
  ["Arizam qayerga boradi?", "Ariza bir zumda ustaxonamizning Telegram kanaliga tushadi. Navbatchi usta 15 daqiqa ichida siz bilan bog'lanadi."],
  ["To'lovni qanday amalga oshirsam bo'ladi?", "Naqd, Uzcard, Humo, Visa kartalari hamda Click va Payme orqali. To'lov faqat ish topshirilganda olinadi."],
];

/* ---------------- USTALAR (namuna / to'qima profillar) ---------------- */
export type Review = { author: string; device: string; rating: number; text: string; date: string };
export type Region = "Samarqand sh." | "Kattaqo'rg'on" | "Urgut" | "Pastdarg'om";
export const REGIONS: Region[] = ["Samarqand sh.", "Kattaqo'rg'on", "Urgut", "Pastdarg'om"];

export const MAIN_ADDRESS = "Samarqand sh., Mirzo Ulug'bek ko'chasi, 42";

export type Master = {
  slug: string; name: string; role: string; cats: CatId[]; years: number; rating: number; jobs: number;
  color: string; status: "online" | "busy" | "off"; bio: string; skills: string[]; certs: string[];
  schedule: string; quote: string; reviews: Review[];
  /** Hudud (filtr uchun), to'liq manzil va mo'ljal */
  region: Region; address: string; landmark: string;
};

export const MASTERS: Master[] = [
  {
    slug: "jasur-karimov", region: "Samarqand sh.", address: "Samarqand sh., Mirzo Ulug'bek ko'chasi, 42 (bosh filial)", landmark: "Registon maydonidan 5 daqiqa", name: "Jasur Karimov", role: "Bosh usta · Smartfonlar", cats: ["phone", "tablet"],
    years: 11, rating: 4.9, jobs: 3480, color: "#d4ff3a", status: "online",
    bio: "Ustaxona asoschilaridan biri. Smartfon va planshetlarning ekran, korpus va mikrosxema darajasidagi ta'mirida 11 yillik tajriba. Murakkab holatlarni yoqtiradi — boshqalar \"tuzalmaydi\" degan qurilmalar ko'pincha unga keladi.",
    skills: ["OLED ekran almashtirish", "Mikrokavsharlash", "Face ID / Touch ID tiklash", "Suvdan keyingi tiklash"],
    certs: ["Mikrosxemotexnika, 2-daraja", "Apple qurilmalari bo'yicha kurs"],
    schedule: "Du–Sha · 09:00–18:00", quote: "Har bir telefon ichida kimningdir xotiralari bor — shunga yarasha ehtiyot bo'laman.",
    reviews: [
      { author: "Nodira S.", device: "iPhone 14 Pro", rating: 5, text: "Ekran 2 soatda almashtirildi, Face ID ham ishlayapti. Juda tushunarli tushuntirib berdi.", date: "2026-11-28" },
      { author: "Akmal T.", device: "Samsung S23", rating: 5, text: "Suvga tushgan telefonni tikladi, rasmlar ham saqlanib qoldi. Rahmat!", date: "2026-10-14" },
      { author: "Feruza M.", device: "iPad Air", rating: 4, text: "Sifatli, lekin ehtiyot qism kelishini bir kun kutdim.", date: "2026-09-03" },
    ],
  },
  {
    slug: "dilshod-rahimov", region: "Samarqand sh.", address: "Samarqand sh., Dagbitskaya ko'chasi, 18", landmark: "Universitet xiyoboni yaqinida", name: "Dilshod Rahimov", role: "Noutbuk va PK mutaxassisi", cats: ["laptop", "pc"],
    years: 8, rating: 4.8, jobs: 2150, color: "#ff5a1f", status: "busy",
    bio: "Noutbuk ona platalari, BGA-kavsharlash va sovutish tizimlari bo'yicha mutaxassis. Gaming noutbuklarni tozalash va apgreydni sevib bajaradi.",
    skills: ["BGA reboll", "Matritsa almashtirish", "Sovutish tizimi", "SSD / RAM apgreyd"],
    certs: ["Elektronika muhandisi (TATU)", "Lenovo/ASUS servis treningi"],
    schedule: "Se–Ya · 10:00–19:00", quote: "Noutbuk qizimasa — egasi ham asabiylashmaydi.",
    reviews: [
      { author: "Bobur A.", device: "ASUS ROG", rating: 5, text: "Tozalashdan keyin harorat 20 gradusga tushdi. O'yinlar endi qotmayapti.", date: "2026-12-02" },
      { author: "Zarina K.", device: "MacBook Air M1", rating: 5, text: "Klaviaturani almashtirdi, juda toza ish.", date: "2026-11-11" },
    ],
  },
  {
    slug: "malika-ergasheva", region: "Kattaqo'rg'on", address: "Kattaqo'rg'on sh., Amir Temur ko'chasi, 7", landmark: "Markaziy dehqon bozori ro'parasida", name: "Malika Ergasheva", role: "Diagnostika va dasturiy ta'minot", cats: ["phone", "pc", "tablet"],
    years: 6, rating: 5.0, jobs: 1720, color: "#8b7bff", status: "online",
    bio: "Qurilmani ochmasdan turib muammoning yarmini topadi. Proshivka, ma'lumotlarni tiklash, viruslardan tozalash va OS o'rnatish bo'yicha mas'ul.",
    skills: ["Ma'lumotlarni tiklash", "Proshivka / flash", "Viruslardan tozalash", "Windows / macOS / Linux"],
    certs: ["CompTIA A+", "Data Recovery asoslari"],
    schedule: "Du–Ju · 09:00–18:00", quote: "To'g'ri diagnostika — ta'mirning yarmi.",
    reviews: [
      { author: "Sherzod N.", device: "Xiaomi 13", rating: 5, text: "\"Bootloop\"dan chiqarib berdi, hech narsa o'chmadi.", date: "2026-12-09" },
      { author: "Gulnora R.", device: "HP Pavilion", rating: 5, text: "Kompyuter uchib ketgandi, diplom ishimni tiklab berishdi!", date: "2026-10-20" },
    ],
  },
  {
    slug: "bekzod-toshmatov", region: "Urgut", address: "Urgut tumani, Urgut sh., Alisher Navoiy ko'chasi, 23", landmark: "Tuman hokimligi yonida", name: "Bekzod Toshmatov", role: "Televizor va audio texnika", cats: ["tv", "audio"],
    years: 14, rating: 4.8, jobs: 4010, color: "#2bd46b", status: "online",
    bio: "Kineskopli televizorlar davridan beri ishlaydi. Bugun LED/OLED panellar, quvvat bloklari va professional audio kuchaytirgichlar bilan ishlaydi.",
    skills: ["LED podsvetka", "Quvvat bloki ta'miri", "T-con / main plata", "Kuchaytirgichlar"],
    certs: ["Radiotexnika kolleji", "Samsung/LG servis treningi"],
    schedule: "Du–Sha · 10:00–20:00", quote: "Eski usta — yangi texnika. Eng yaxshi kombinatsiya.",
    reviews: [
      { author: "Rustam Y.", device: "LG 55\"", rating: 5, text: "Ekran qorayib qolgandi, podsvetkani bir kunda almashtirib berdi.", date: "2026-11-30" },
      { author: "Kamola D.", device: "JBL kolonka", rating: 4, text: "Ovoz tiniq bo'ldi, narxi ham mos.", date: "2026-09-25" },
    ],
  },
  {
    slug: "sardor-yusupov", region: "Pastdarg'om", address: "Pastdarg'om tumani, Juma sh., Mustaqillik ko'chasi, 5", landmark: "Viloyat bo'ylab uyga chiqadi", name: "Sardor Yusupov", role: "Maishiy texnika ustasi", cats: ["home"],
    years: 9, rating: 4.7, jobs: 2630, color: "#ffc93a", status: "off",
    bio: "Kir yuvish mashinalari, mikroto'lqinli pechlar va konditsionerlar. Uyga chiqib ta'mirlash xizmati asosan uning zimmasida.",
    skills: ["Kir yuvish mashinalari", "Konditsioner servis", "Mikroto'lqinli pech", "Uyga chiqish"],
    certs: ["Sovutish texnikasi kursi", "Elektr xavfsizligi, 3-guruh"],
    schedule: "Du–Sha · 08:00–17:00 (uyga chiqish)", quote: "Mashina yuvmasa — uyda kayfiyat ham bo'lmaydi.",
    reviews: [
      { author: "Dilnoza H.", device: "Samsung kir yuvish mashinasi", rating: 5, text: "Uyga kelib, 1 soatda nasosni almashtirdi.", date: "2026-12-05" },
      { author: "Javlon O.", device: "Artel konditsioner", rating: 4, text: "Tez keldi, freon to'ldirildi, hammasi joyida.", date: "2026-08-17" },
    ],
  },
  {
    slug: "otabek-nazarov", region: "Samarqand sh.", address: "Samarqand sh., Gagarin ko'chasi, 61", landmark: "Siyob bozori yaqinida", name: "Otabek Nazarov", role: "O'yin konsollari va gadjetlar", cats: ["game", "audio", "phone"],
    years: 5, rating: 4.9, jobs: 1180, color: "#3ad4ff", status: "busy",
    bio: "PlayStation va Xbox konsollari, joystiklar, simsiz quloqchinlar. O'zi ham geymer — konsolni qanday \"sevish\" kerakligini biladi.",
    skills: ["HDMI port almashtirish", "Joystik drift", "Konsol tozalash", "TWS quloqchinlar"],
    certs: ["Mikrokavsharlash kursi"],
    schedule: "Ch–Ya · 12:00–21:00", quote: "Konsol — bu ham sport inventari. Ehtiyot qilish kerak.",
    reviews: [
      { author: "Ulug'bek F.", device: "PS5", rating: 5, text: "HDMI port almashtirildi, 3 soatda tayyor bo'ldi.", date: "2026-12-12" },
      { author: "Madina B.", device: "DualSense", rating: 5, text: "Drift butunlay yo'qoldi, kafolat ham berishdi.", date: "2026-11-02" },
    ],
  },
];

export const masterBySlug = (slug: string) => MASTERS.find((m) => m.slug === slug);
export const initials = (name: string) => name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
export const STATUS_LABEL = { online: "Hozir bo'sh", busy: "Band", off: "Dam olishda" } as const;

/* ---------------- HELPERS ---------------- */
export const fmt = (n: number) => Math.round(n).toLocaleString("ru-RU").replace(/\u00a0/g, " ");
export const fmtTime = (h: number) => (h < 1 ? `${h * 60} daq` : h < 24 ? `${h} soat` : `${h / 24} kun`);
export const fmtWarr = (d: number) => (d >= 30 ? `${d / 30} oy` : `${d} kun`);
