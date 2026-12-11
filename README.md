# Konverter App - Dewi Sintya

Aplikasi konverter satuan berbasis React Native + Expo dengan desain warm luxury bertema coklat-cream.

## Preview Konsep

- Tema warna: cream, ivory, caramel, espresso, terracotta
- Gaya: modern-klasik, mewah, estetik
- Fokus: pengalaman konversi yang cepat, nyaman, dan mudah diperluas

## Fitur Utama

- Konversi berbasis data `KONVERSI` (mudah ditambah tanpa ubah logika utama)
- Pilihan jenis konversi dengan UI chip/pill
- Input angka dengan validasi format desimal
- Pesan error ramah jika input bukan angka valid
- Tombol `Tukar arah` (ikon panah bolak-balik) untuk membalik satuan asal-tujuan
- Kartu hasil konversi premium dengan format angka rapi
- Seluruh warna dan tipografi terpusat di objek `TEMA`

## Konversi yang Tersedia

- Jam -> Menit
- Meter -> Kaki
- Liter -> Galon

## Teknologi

- Expo SDK 58
- React Native 0.88
- React 19
- ESLint (expo lint)

## Cara Menjalankan

Pastikan Node.js sudah terpasang, lalu jalankan:

```bash
npm install
npx expo start
```

Perintah tambahan:

```bash
npx expo start --android
npx expo start --ios
npx expo start --web
npx expo lint
```

## Struktur Proyek Singkat

```text
KonverterApp/
|- App.js
|- index.js
|- app.json
|- package.json
|- assets/
```

## Cara Menambah Konversi Baru

Buka `App.js`, lalu tambahkan satu baris objek pada array `KONVERSI`:

```js
{ id: 'cm-inch', label: 'Cm ke Inch', satuanAsal: 'Cm', satuanHasil: 'Inch', faktor: 0.393701 }
```

Tidak perlu mengubah logika lain, karena render tombol dan perhitungan akan mengikuti data baru.

## Kustomisasi Tampilan

Semua warna, font, dan ukuran disimpan dalam objek `TEMA` di bagian atas `App.js`.

Anda bisa mengubah:

- Palet warna utama
- Font serif/sans
- Ukuran judul, input, dan hasil

## Lisensi

MIT (mengikuti template Expo).
