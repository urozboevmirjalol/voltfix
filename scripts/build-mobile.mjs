// Android ilova uchun statik build: API route vaqtincha chetga olinadi
// (statik eksportda server qismi bo'lmaydi — ilova arizani sayt API'siga yuboradi).
import { renameSync, existsSync, rmSync } from "node:fs";
import { execSync } from "node:child_process";

const api = "app/api";
const tmp = ".api-mobile-tmp";

if (!process.env.NEXT_PUBLIC_API_BASE) {
  console.warn("\n⚠  NEXT_PUBLIC_API_BASE berilmagan — ilovadagi forma ariza yubora olmaydi (faqat qo'ng'iroq tugmasi).");
  console.warn("   Masalan:  NEXT_PUBLIC_API_BASE=https://sizning-sayt.vercel.app npm run build:mobile\n");
}

if (existsSync(tmp)) renameSync(tmp, api); // oldingi xato build'dan qolgan bo'lsa
rmSync("out", { recursive: true, force: true });
renameSync(api, tmp);
try {
  execSync("next build", { stdio: "inherit", env: { ...process.env, MOBILE_EXPORT: "1", NEXT_PUBLIC_MOBILE: "1" } });
} finally {
  renameSync(tmp, api);
}
