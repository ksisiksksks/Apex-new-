# APEX AI - Smart AI Assistant

AI chatbot dengan sistem login, usage limit, dan upgrade Pro via WhatsApp.

## 🚀 Fitur Utama

### ✅ Sistem Login & Sign Up
- Sign up dengan username & password
- Login sistem yang aman
- Data tersimpan di localStorage

### ✅ Free Plan
- **50 pesan gratis per 5 jam**
- Timer reset otomatis
- Usage tracking real-time

### ✅ Pro Plan
- **Username:** `pro3333`
- **Password:** `kalomauprobelisamarafi`
- Unlimited messages
- No time limit

### ✅ Upgrade via WhatsApp
- Redirect otomatis ke WhatsApp
- Nomor: **085267718086**
- Template pesan sudah terisi

### ✅ Mobile Friendly
- Responsive design
- Touch-optimized
- Sidebar hamburger menu
- Bottom navigation

### ✅ Chat Features
- AI powered by Puter.js
- Markdown support
- Code highlighting
- Copy message & code
- Export chat (.txt)
- Typing animation
- Chat history per user

---

## 📱 Deploy ke GitHub Pages

### Langkah 1: Buat Repository

1. Buka https://github.com/new
2. Nama: `apex-ai`
3. Pilih **Public**
4. **JANGAN** centang "Add a README"
5. Klik **Create repository**

### Langkah 2: Upload File (iPad Safari)

**Buat file satu per satu:**

1. Klik **creating a new file**
2. Nama: `index.html`
3. Copy paste kode index.html dari chat
4. Klik **Commit new file**

Ulangi untuk:
- `style.css`
- `script.js`
- `README.md` (file ini)

### Langkah 3: Aktifkan GitHub Pages

1. Klik **Settings**
2. Klik **Pages** (menu kiri)
3. Source: **main** branch
4. Folder: **/ (root)**
5. Klik **Save**
6. Tunggu 2-3 menit
7. Website live: `https://USERNAME.github.io/apex-ai/`

---

## 🔐 Akun & Login

### Cara Sign Up (Free):
1. Klik tab **Sign Up**
2. Isi username (min 3 karakter)
3. Isi password (min 6 karakter)
4. Confirm password
5. Klik **Sign Up**

### Cara Login (Free):
1. Login dengan username & password yang sudah dibuat

### Akun Pro:
```
Username: pro3333
Password: kalomauprobelisamarafi
```

---

## ⚙️ Kustomisasi

### Ubah Prompt AI
File: `script.js` - Baris 4
```javascript
const SYSTEM_PROMPT = "Tulis prompt AI kamu di sini";
```

### Ubah Akun Pro
File: `script.js` - Baris 7-8
```javascript
const PRO_USERNAME = "username_baru";
const PRO_PASSWORD = "password_baru";
```

### Ubah WhatsApp
File: `script.js` - Baris 11-12
```javascript
const WA_NUMBER = "6285267718086"; // Ganti nomor
const WA_MESSAGE = "Pesan custom kamu";
```

### Ubah Limit Free
File: `script.js` - Cari `50` (limit pesan)
File: `script.js` - Cari `5 * 60 * 60 * 1000` (5 jam dalam ms)

### Ubah Warna
File: `style.css` - Baris 8-9
```css
--accent-blue: #00d4ff;
--accent-purple: #a855f7;
```

---

## 📝 Edit dari iPad

1. Buka repository di Safari
2. Klik file yang mau diedit
3. Klik icon **pensil** ✏️
4. Edit kode
5. Scroll bawah → **Commit changes**
6. Tunggu 1-2 menit → refresh website

---

## 🎨 UI Features

- **Dark theme** futuristik
- **Glassmorphism** design
- **Animated gradient** background
- **Mobile responsive**
- **Touch gestures**
- **Smooth animations**
- **Usage progress bar**
- **Timer countdown**

---

## 🔧 Troubleshooting

### AI tidak merespon
- Buka Console (F12 di desktop)
- Refresh halaman
- Cek koneksi internet

### Limit tidak reset
- Tunggu sampai timer habis
- Atau clear localStorage:
  ```javascript
  localStorage.clear()
  ```

### Login tidak berfungsi
- Clear cache browser
- Coba signup akun baru
- Cek username min 3 karakter

### WhatsApp tidak terbuka
- Cek nomor di `script.js`
- Pastikan format: `6285267718086` (dengan 62)

### Mobile menu tidak keluar
- Tap icon hamburger ☰
- Tap di luar sidebar untuk tutup

---

## 📊 Data Storage

Semua data tersimpan di **localStorage**:

- `users` - Database user (username & password)
- `currentUser` - User yang sedang login
- `usage_USERNAME` - Usage count & reset time
- `chatHistory_USERNAME` - Chat history per user

**Clear semua data:**
```javascript
localStorage.clear()
```

---

## 🌐 Browser Support

✅ Chrome/Edge  
✅ Safari (Desktop & iOS)  
✅ Firefox  
✅ Mobile browsers  

---

## 📱 WhatsApp Integration

Ketika user klik **Upgrade to Pro**:

1. Redirect ke WhatsApp Web/App
2. Nomor: 085267718086
3. Pesan otomatis: "Halo, saya ingin upgrade ke Apex AI Pro. Mohon informasi lebih lanjut."

Format URL:
```
https://wa.me/6285267718086?text=PESAN
```

---

## 🎯 Usage Flow

### Free User:
1. Sign up/Login
2. Dapat 50 pesan
3. Setiap pesan -1 dari quota
4. Setelah 5 jam → reset ke 50
5. Kalau habis → popup upgrade

### Pro User:
1. Login dengan `pro3333`
2. Unlimited messages
3. Tidak ada timer
4. Tidak ada limit

---

## 💡 Tips

- **iPad:** Pakai Working Copy app untuk edit lebih mudah
- **Mobile:** Sidebar auto-close setelah action
- **Export:** Download chat as .txt file
- **New Chat:** Simpan chat lama otomatis
- **Logout:** Data tetap tersimpan

---

## 🔗 Links

- Repository: `https://github.com/USERNAME/apex-ai`
- Live Site: `https://USERNAME.github.io/apex-ai/`
- WhatsApp: `https://wa.me/6285267718086`

Ganti `USERNAME` dengan username GitHub kamu.

---

**Made with ⚡ APEX AI**

*Powered by Puter.js v2*
