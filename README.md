# SainsMudah

Platform pembelajaran interaktif **Sains KSSM Tingkatan 1, 2 dan 3** yang **100% percuma** dan dibina khusus untuk membantu pelajar yang lemah membina keyakinan daripada asas sehingga mencapai **Skor A UASA (>= 82%)**.

## Ciri Utama

- **Pelajaran Mikro & Analogi**: Setiap bab diterangkan dalam langkah pendek berserta analogi kehidupan harian, istilah dwibahasa (BM / EN untuk DLP), dan tip peperiksaan.
- **12 Makmal Maya Interaktif**: Simulasi ketumpatan, sel, jirim, optik, pH, litar elektrik, tuas, gelombang bunyi, respirasi, peredaran darah, termokimia, dan transformer.
- **Kuiz Berperingkat & Simulator UASA**: Soalan Bahagian A, B, dan C dengan penjejakan kata kunci serta pelan pemulihan pintar bagi topik lemah.
- **Bank Formula & Latihan KPS**: Kalkulator formula interaktif serta latihan mengenal pasti pemboleh ubah (PM, PB, PD), hipotesis, dan inferens.
- **Simpanan Tempatan Selamat**: Kemajuan disimpan terus dalam `localStorage` tanpa perlu daftar akaun, berserta eksport dan import JSON.

## Pembangunan Tempatan

```bash
npm install
npm run dev
```

## Ujian & Binaan Produksi

```bash
npm test
npm run build
```

## Cara Sambung AI Percuma (Pilihan Untuk SainsBot)

Secara lalai, **SainsBot** berjalan 100% percuma secara luar talian tanpa API key. Jika anda mahu jawapan perbualan AI bebas daripada model LLM China/percuma:

1. **Cara Terus di Pelayar (BYOK)**:
   - Daftar akaun percuma di **Zhipu AI / Z.ai** (`https://z.ai`, model `glm-4.5-flash` adalah `$0.00` percuma) atau **OpenRouter** (`https://openrouter.ai`, model `openrouter/free`).
   - Buka **Tanya SainsBot** > **Tetapan AI**, pilih penyedia, tampal API key anda, dan klik **Simpan & Uji Sambungan**.
   - Kunci hanya disimpan dalam `localStorage` pelayar anda dan tidak pernah dieksport dalam fail sandaran JSON.

2. **Cara Proksi Pelayan Percuma (Cloudflare Pages / Vercel)**:
   - Fail fungsi proksi sudah tersedia di `functions/api/sainsbot.ts` (Cloudflare Pages) dan `api/sainsbot.ts` (Vercel).
   - Tetapkan pemboleh ubah persekitaran pelayan anda:
     - `AI_API_KEY`: API key Z.ai / OpenRouter anda
     - `AI_BASE_URL` (pilihan): lalai ke `https://api.z.ai/api/paas/v4/chat/completions`
     - `AI_MODEL` (pilihan): lalai ke `glm-4.5-flash`
   - Di pelayar, pilih penyedia **Proksi Web** dalam **Tetapan AI** supaya pengguna akhir tidak perlu memasukkan sebarang kunci.
