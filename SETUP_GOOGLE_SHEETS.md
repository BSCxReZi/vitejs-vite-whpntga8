# Setup Google Sheets sebagai Database

## Langkah-langkah Setup:

### 1. Buat Google Sheets
- Buka [Google Sheets](https://sheets.google.com)
- Buat spreadsheet baru
- Beri nama "Database Absensi"

### 2. Setup Header
Buat header di baris pertama:
| A | B | C | D | E |
|---|---|---|---|---|
| ID | Nama | Tanggal | Status | Waktu |

### 3. Buat Google Apps Script
- Di Google Sheets, klik **Extensions** → **Apps Script**
- Hapus kode default
- Copy paste kode dari file `google-apps-script.js`
- Klik **Save** (Ctrl+S)

### 4. Deploy Web App
- Klik **Deploy** → **New deployment**
- Pilih type: **Web app**
- Execute as: **Me**
- Who has access: **Anyone**
- Klik **Deploy**
- Copy **Web app URL**

### 5. Update Kode Website
- Buka file `src/services/sheetsService.js`
- Ganti `YOUR_SCRIPT_ID` dengan URL yang didapat dari step 4
- Contoh: `https://script.google.com/macros/s/AKfycbx.../exec`

### 6. Test Koneksi
- Buka website absensi
- Login sebagai admin
- Klik "Kirim ke Google Sheets"
- Cek Google Sheets apakah data masuk

## Fitur yang Tersedia:

### Otomatis Sync
- Setiap kali user melakukan absensi, data otomatis terkirim ke Google Sheets
- Data tersimpan real-time

### Manual Sync
- Admin bisa manual sync semua data
- Bisa mengambil data dari Google Sheets
- Export data ke CSV

### Keamanan
- Data tersimpan di Google Sheets milik Anda
- Akses terkontrol melalui Google Account
- Backup otomatis oleh Google

## Troubleshooting:

### Error CORS
- Pastikan Google Apps Script di-deploy dengan akses "Anyone"
- Cek URL script sudah benar

### Data tidak masuk
- Cek console browser untuk error
- Pastikan Google Sheets tidak di-protect
- Cek permission Google Apps Script

### Slow Response
- Google Apps Script kadang lambat
- Data tetap tersimpan di localStorage sebagai backup