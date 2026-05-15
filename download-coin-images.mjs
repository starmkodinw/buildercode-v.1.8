/**
 * download-coin-images.mjs
 * 
 * Usage: node download-coin-images.mjs
 * 
 * ดึงรูป coin ทั้งหมดจาก Hyperliquid แล้วเก็บที่ public/coins/
 * - Regular perps  → public/coins/BTC.svg
 * - HIP-3          → public/coins/xyz:GOLD.svg  (ใช้ชื่อ fullCoin เป็น filename)
 */

import fs from "fs";
import path from "path";
import https from "https";
import http from "http";

const BASE_URL = "https://api.hyperliquid.xyz";
const IMAGE_BASE = "https://app.hyperliquid.xyz/coins";
const OUTPUT_DIR = path.resolve("public/coins");

// ── helpers ───────────────────────────────────────────────────

function post(url, body) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const urlObj = new URL(url);
    const lib = urlObj.protocol === "https:" ? https : http;
    const req = lib.request(
      { hostname: urlObj.hostname, path: urlObj.pathname, method: "POST",
        headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) } },
      (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => resolve(JSON.parse(data)));
      }
    );
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const lib = url.startsWith("https") ? https : http;
    const file = fs.createWriteStream(dest);
    lib.get(url, (res) => {
      if (res.statusCode === 404) {
        file.close();
        fs.unlink(dest, () => {});
        return resolve(false); // ไม่มีรูป skip
      }
      res.pipe(file);
      file.on("finish", () => { file.close(); resolve(true); });
    }).on("error", (e) => { fs.unlink(dest, () => {}); reject(e); });
  });
}

// sanitize filename — แทน : ด้วย _ สำหรับ filesystem แต่เก็บ mapping ไว้
function toFilename(coin) {
  return coin.replace(/:/g, "_") + ".svg";
}

// ── main ──────────────────────────────────────────────────────

async function main() {
  // สร้าง output dir
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  // 1. fetch regular perps
  console.log("Fetching regular perps...");
  const [meta] = await post(`${BASE_URL}/info`, { type: "metaAndAssetCtxs" });
  const perpCoins = meta.universe.map((a) => a.name); // ["BTC", "ETH", ...]

  // 2. fetch perpDexs (HIP-3)
  console.log("Fetching HIP-3 dexs...");
  const perpDexs = await post(`${BASE_URL}/info`, { type: "perpDexs" });

  const hip3Coins = new Set();
  for (const dex of perpDexs) {
    if (!Array.isArray(dex?.assetToStreamingOiCap)) continue;
    for (const [fullCoin] of dex.assetToStreamingOiCap) {
      hip3Coins.add(fullCoin); // "xyz:GOLD", "xyz:TSLA" etc.
    }
  }

  // 3. รวม coin list ทั้งหมด
  const allCoins = [
    ...perpCoins.map((c) => ({ coin: c, isHip3: false, url: `${IMAGE_BASE}/${c}.svg` })),
    ...[...hip3Coins].map((c) => ({ coin: c, isHip3: true, url: `${IMAGE_BASE}/${c}.svg` })),
  ];

  console.log(`Total: ${allCoins.length} coins (${perpCoins.length} perps + ${hip3Coins.size} HIP-3)`);

  // 4. download ทีละตัว
  let success = 0, skip = 0, fail = 0;
  for (const { coin, url } of allCoins) {
    const filename = toFilename(coin);
    const dest = path.join(OUTPUT_DIR, filename);

    // skip ถ้ามีอยู่แล้ว
    if (fs.existsSync(dest)) {
      skip++;
      continue;
    }

    try {
      const ok = await downloadFile(url, dest);
      if (ok) {
        success++;
        console.log(`  ✓ ${coin} → ${filename}`);
      } else {
        console.log(`  — ${coin} (no image)`);
        skip++;
      }
    } catch (e) {
      console.error(`  ✗ ${coin}: ${e.message}`);
      fail++;
    }

    // throttle เล็กน้อยไม่ให้ spam
    await new Promise((r) => setTimeout(r, 50));
  }

  // 5. สร้าง manifest JSON สำหรับให้ Next.js อ่าน mapping
  const manifest = {};
  for (const { coin } of allCoins) {
    const filename = toFilename(coin);
    const dest = path.join(OUTPUT_DIR, filename);
    if (fs.existsSync(dest)) {
      manifest[coin] = `/coins/${filename}`;
    }
  }
  const manifestPath = path.resolve("public/coins/manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

  console.log(`\nDone! ✓${success} —${skip} ✗${fail}`);
  console.log(`Manifest: ${manifestPath} (${Object.keys(manifest).length} entries)`);
  console.log(`\nUsage in code:`);
  console.log(`  import manifest from "@/public/coins/manifest.json"`);
  console.log(`  const src = manifest[coin] ?? \`https://app.hyperliquid.xyz/coins/\${coin}.svg\``);
}

main().catch(console.error);
