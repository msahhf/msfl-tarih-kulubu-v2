#!/usr/bin/env node
/**
 * Bülten örnek sayısını HTML'den PDF'e dönüştürür.
 * Çalıştırmak için: node scripts/bulten/html-to-pdf.mjs
 * (Chromium/Chrome HEADLESS gerektirir)
 */

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const htmlPath = resolve(root, "scripts", "bulten", "ornek-sayi.html");
const outPath = resolve(root, "public", "bulten", "ornek-sayi-01.pdf");

if (!existsSync(htmlPath)) {
  console.error("HTML dosyası bulunamadı:", htmlPath);
  process.exit(1);
}

// Chromium/Chrome yolları
const chromeCandidates = [
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/opt/google/chrome/chrome",
];

let chrome = null;
for (const c of chromeCandidates) {
  if (existsSync(c)) {
    chrome = c;
    break;
  }
}

if (!chrome) {
  console.error("Chromium/Chrome bulunamadı. Lütfen 'sudo apt install chromium' veya Chrome kurun.");
  process.exit(1);
}

const args = [
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--disable-dev-shm-usage",
  `--print-to-pdf=${outPath}`,
  `--print-to-pdf-no-header`,
  htmlPath,
];

console.log("Chromium:", chrome);
console.log("Girdi:", htmlPath);
console.log("Çıktı:", outPath);

const child = spawn(chrome, args, { stdio: "inherit" });

child.on("close", (code) => {
  if (code === 0) {
    console.log("\n✓ PDF başarıyla oluşturuldu:", outPath);
  } else {
    console.error("\n✗ Chromium hata kodu:", code);
    process.exit(code);
  }
});