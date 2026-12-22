# SainsMudah: Sistem Reka Bentuk (Pandai-Inspired Emerald & Mint Studio)

Dokumen ini mengunci identiti visual, tipografi, dan peraturan kualiti UI untuk **SainsMudah** agar setiap komponen konsisten, ceria tetapi serius akademik, mesra pelajar lemah, dan jelas dibaca pada telefon mahupun komputer.

## 1. Palet Warna Teras

### Mod Cerah: Pandai Emerald & Mint
- **Kanvas Utama (`--bg-canvas`)**: `#FFFFFF` (kanvas putih bersih dan jelas)
- **Permukaan Pudina (`--bg-mint`)**: `#EAFBF2` (bahagian serlahan lembut dan `.bg-mint-grid`)
- **Permukaan Lembut (`--bg-muted`)**: `#F2F6F4`
- **Sempadan Halus (`--border-subtle`)**: `#C8ECD7` (garis sempadan pudina 1px yang kemas)
- **Teks Utama (`--ink-primary`)**: `#172329`
- **Teks Sekunder (`--ink-secondary`)**: `#3B4B54`
- **Aksen Utama Zamrud (`--accent-primary`)**: `#00854D` (hover `#006B3D`, lembut `#E6F9EF`, hutan `#0D4E3B`)
- **Aksen SainsBot Biru Diraja (`--accent-bot`)**: `#1D4ED8` (gelap `#17348A`, lembut `#E8EFFF`)
- **Kaki Halaman Gelap (`--footer-bg`)**: `#161D22`
- **Tingkatan 1 (`--theme-f1`)**: `#00854D` (`#E6F9EF`)
- **Tingkatan 2 (`--theme-f2`)**: `#0A7490` (`#E5F5FA`)
- **Tingkatan 3 (`--theme-f3`)**: `#C2590C` (`#FEF1E6`)

### Mod Gelap: Deep Observatory Emerald-Slate
- **Kanvas Utama (`--bg-canvas`)**: `#0B1412`
- **Permukaan Kad (`--bg-surface`)**: `#12201D`
- **Permukaan Pudina Gelap (`--bg-mint`)**: `#122822`
- **Teks Utama (`--ink-primary`)**: `#EEF6F3`
- **Aksen Utama (`--accent-primary`)**: `#34D399`

Semua pasangan teks dan latar belakang memenuhi kontras **WCAG AA >= 4.5:1** dalam kedua-dua mod cerah dan mod gelap.

## 2. Tipografi & Hierarki

- **Fon Tajuk (`--font-display`)**: `Plus Jakarta Sans` (berat 600, 700, 800)
- **Fon Badan (`--font-body`)**: `Inter` (berat 400, 500, 600, 700)
- **Angka Markah & Jadual**: gunakan kelas `.tabular-nums` (`font-variant-numeric: tabular-nums`) agar penjajaran markah, syiling, XP, dan kiraan tidak melompat.
- **Pembalutan Tajuk**: semua `h1, h2, h3, h4` menggunakan `overflow-wrap: break-word; min-width: 0;`.

## 3. Peraturan Anti-Slop (Mandatori)

1. **Tiada sengkang em (em-dash)**: Dilarang menggunakan aksara sengkang em (U+2014) dalam mana-mana teks UI, label, tajuk, atau kandungan. Gunakan `:`, `-`, atau `,`.
2. **Tiada kod hex mentah dalam TSX**: Semua warna dalam komponen React mesti merujuk pemboleh ubah CSS (`var(--...)`).
3. **Tiada kecerunan ungu-biru generik atau metrik palsu**: Semua angka liputan silibus dan kemajuan pengguna adalah data sebenar daripada kandungan dan `localStorage`.
4. **Kawalan Limpahan & Pergerakan**:
   - Gunakan `overflow-x: clip` pada `html, body` (bukan `100vw`).
   - Dilarang menggunakan `transition: all`; nyatakan sifat khusus (contoh: `transition-colors`, `transition-transform`).
   - Hormati `@media (prefers-reduced-motion: reduce)`.
