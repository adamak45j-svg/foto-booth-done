# 🚀 GitHub Pages Deployment Guide

## Cara Deploy FUNFRAME STUDIO ke GitHub Pages

### 📋 Langkah-langkah:

#### 1. Push ke GitHub Repository
```bash
# Initialize git (jika belum)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - FUNFRAME STUDIO photobooth"

# Add remote (ganti dengan repo Anda)
git remote add origin https://github.com/USERNAME/REPO-NAME.git

# Push to main branch
git push -u origin main
```

#### 2. Aktifkan GitHub Pages
1. Buka repository di GitHub
2. Klik **Settings** (tab di atas)
3. Scroll ke bagian **Pages** (menu kiri)
4. Di **Source**, pilih **main** branch
5. Pilih **/ (root)** folder
6. Klik **Save**
7. Tunggu 1-2 menit untuk deployment

#### 3. Akses Website
Website akan tersedia di:
```
https://USERNAME.github.io/REPO-NAME/
```

---

## ⚠️ Penting untuk Mobile Access

### HTTPS Requirement
- **Camera API** memerlukan HTTPS untuk bekerja di mobile
- GitHub Pages otomatis menyediakan HTTPS ✅
- Jangan gunakan HTTP untuk production

### Mobile Permissions
Saat pertama kali buka di mobile, browser akan meminta izin:
- ✅ **Allow Camera** - untuk photobooth
- ✅ **Allow Audio** - untuk background music (optional)

---

## 🔧 Fitur yang Tersedia di GitHub Pages

### ✅ Berfungsi Normal:
- 📸 Camera photobooth dengan countdown
- 🎨 90+ photo frames
- 🖼️ 9 layout options (Strip, Grid, Purikura, Newspaper, dll)
- ✂️ Photo editor dengan filters & stickers
- 💾 Download hasil foto (PNG/JPG)
- 🎵 Background music player
- 🌙 Dark/Light mode
- 🌐 Bilingual (EN/ID)
- 📱 Responsive mobile design
- 🎨 Admin frame management (localStorage)

### ❌ Tidak Tersedia (Memerlukan Backend):
- 💝 **LDR Together Mode** - Fitur ini memerlukan Node.js server
  - Untuk menggunakan LDR mode, deploy server.js ke platform seperti:
    - Heroku
    - Railway
    - Render
    - Vercel (dengan serverless functions)

---

## 📱 Testing di Mobile

### Android Chrome/Firefox:
```
1. Buka https://USERNAME.github.io/REPO-NAME/
2. Klik "Masuk ke Photobooth"
3. Allow camera permission
4. Allow audio permission (untuk musik)
```

### iPhone Safari:
```
1. Buka https://USERNAME.github.io/REPO-NAME/
2. Klik "Masuk ke Photobooth"
3. Tap "Allow" untuk camera
4. Tap "Allow" untuk microphone (jika muncul)
5. Untuk musik, tap Music button setelah masuk
```

---

## 🐛 Troubleshooting

### Camera tidak muncul di mobile:
- ✅ Pastikan menggunakan HTTPS (bukan HTTP)
- ✅ Check browser permissions: Settings > Site Settings > Camera
- ✅ Reload page dan allow permission lagi
- ✅ Gunakan browser terbaru (Chrome/Safari)

### Music tidak autoplay di mobile:
- ✅ Normal! Browser mobile memblok autoplay
- ✅ Solusi: Klik tombol "Music ON" setelah masuk site
- ✅ Music akan autoplay di visit berikutnya

### LDR Mode error:
- ✅ Normal! LDR mode memerlukan backend server
- ✅ Untuk GitHub Pages, fitur ini disabled
- ✅ Semua fitur photobooth lain tetap berfungsi

---

## 🔄 Update Website

Setiap kali ada perubahan:
```bash
git add .
git commit -m "Update: deskripsi perubahan"
git push origin main
```

GitHub Pages akan auto-deploy dalam 1-2 menit.

---

## 📂 File Structure untuk GitHub Pages

```
funframe-studio/
├── .nojekyll              ✅ Penting! Agar CSS/JS tidak diabaikan
├── index.html             ✅ Entry point
├── css/
│   └── styles.css         ✅ All styles
├── js/
│   ├── app.js             ✅ Main controller
│   ├── camera.js          ✅ Camera & photobooth
│   ├── editor.js          ✅ Photo editor
│   ├── frame-renderer.js  ✅ Frame rendering
│   ├── frames-data.js     ✅ Frame database
│   ├── i18n.js            ✅ Translations
│   ├── illustrations.js   ✅ Decorations
│   ├── ldr.js             ⚠️ Disabled di static hosting
│   ├── music-player.js    ✅ Background music
│   ├── storage.js         ✅ localStorage
│   └── admin.js           ✅ Frame management
├── music/
│   └── Foto-kita-blur.mp3 ✅ Background music
└── server.js              ❌ Tidak digunakan di GitHub Pages
```

---

## 🌟 Custom Domain (Optional)

Jika ingin menggunakan domain sendiri:
1. Beli domain (misal: `funframe.studio`)
2. Di GitHub Settings > Pages > Custom domain
3. Masukkan domain Anda
4. Update DNS records di domain provider:
   ```
   Type: CNAME
   Name: www
   Value: USERNAME.github.io
   ```

---

## ✅ Checklist Sebelum Deploy

- [ ] File `.nojekyll` ada di root folder
- [ ] Semua path relative (bukan absolute dengan localhost)
- [ ] Test di browser: Chrome, Safari, Firefox
- [ ] Test di mobile: Android & iPhone
- [ ] Camera permission bekerja
- [ ] Music player bekerja (setelah user click)
- [ ] Download foto bekerja
- [ ] Semua 9 layouts berfungsi
- [ ] Dark mode toggle bekerja
- [ ] Language toggle bekerja

---

**Last Updated**: 2024
**Version**: 1.0 (GitHub Pages Ready)
