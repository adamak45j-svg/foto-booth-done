# 🚀 Quick Deploy ke GitHub Pages

## 📝 Panduan Singkat (5 Menit)

### Persiapan
1. Buat akun GitHub (jika belum punya): https://github.com/signup
2. Install Git di komputer: https://git-scm.com/download

### Step 1: Buat Repository Baru
1. Login ke GitHub
2. Klik tombol **"+"** di kanan atas → **"New repository"**
3. Repository name: `funframe-studio` (atau nama lain)
4. Description: `FUNFRAME STUDIO - Interactive Photobooth`
5. Pilih **Public** (agar bisa pakai GitHub Pages gratis)
6. **JANGAN** centang "Add README" atau ".gitignore" (sudah ada)
7. Klik **"Create repository"**

### Step 2: Upload Project

**Option A: Menggunakan Git Command Line (Recommended)**

Buka Command Prompt / Terminal di folder project, lalu jalankan:

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - FUNFRAME STUDIO photobooth"

# Connect ke GitHub (ganti USERNAME dan REPO-NAME dengan milik Anda)
git remote add origin https://github.com/USERNAME/REPO-NAME.git

# Push ke GitHub
git branch -M main
git push -u origin main
```

**Option B: Menggunakan GitHub Desktop (Lebih Mudah)**

1. Download GitHub Desktop: https://desktop.github.com/
2. Login dengan akun GitHub
3. File → Add Local Repository → Pilih folder project ini
4. Klik "Publish repository"
5. Pilih repository name yang sama dengan step 1
6. Klik "Publish repository"

**Option C: Upload Manual via Web**

1. Buka repository di GitHub
2. Klik "uploading an existing file"
3. Drag semua file dan folder ke browser
4. Scroll ke bawah, klik "Commit changes"

⚠️ **Note**: Jangan upload folder `node_modules` jika ada!

### Step 3: Aktifkan GitHub Pages

1. Di repository GitHub, klik tab **"Settings"**
2. Scroll ke menu **"Pages"** di sidebar kiri
3. Di bagian **"Source"**:
   - Branch: pilih **main**
   - Folder: pilih **/ (root)**
4. Klik **"Save"**
5. Tunggu 1-2 menit
6. Refresh halaman, akan muncul link hijau:
   ```
   Your site is live at https://USERNAME.github.io/REPO-NAME/
   ```

### Step 4: Test di Mobile

1. Copy link GitHub Pages Anda
2. Buka di HP Android/iPhone
3. Allow camera & audio permissions
4. Test semua fitur!

---

## 🔄 Update Website (Jika Ada Perubahan)

Setiap kali Anda ubah code:

```bash
git add .
git commit -m "Update: deskripsi perubahan"
git push origin main
```

GitHub Pages akan auto-deploy dalam 1-2 menit.

---

## 🌐 Share Link ke Teman

Setelah deploy, share link ini:
```
https://USERNAME.github.io/REPO-NAME/
```

Ganti USERNAME dan REPO-NAME dengan milik Anda!

---

## 🐛 Troubleshooting

### "Permission denied (publickey)"
**Problem**: Git push gagal
**Solution**:
1. Setup SSH key: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
2. Atau gunakan HTTPS instead (akan diminta password)

### "Site not found (404)"
**Problem**: Link GitHub Pages 404
**Solutions**:
1. Tunggu 2-5 menit lagi (deployment butuh waktu)
2. Pastikan nama file `index.html` lowercase
3. Clear browser cache (Ctrl+Shift+R)
4. Check Settings → Pages untuk URL yang benar

### "Camera not working"
**Problem**: Camera tidak muncul di mobile
**Solutions**:
1. Pastikan pakai HTTPS (GitHub Pages ✅ auto HTTPS)
2. Allow camera permission di browser
3. Reload page
4. Check browser compatibility (Chrome 90+, Safari 14+)

### "Music not playing"
**Problem**: Background music tidak play
**Solutions**:
1. Normal behavior - klik tombol "Music ON"
2. Browser block autoplay music tanpa user interaction
3. Music akan autoplay di visit berikutnya

---

## 📊 Monitoring

### Check Deployment Status:
1. Repository → Actions tab
2. Lihat status "pages build and deployment"
3. ✅ Green = Success
4. ❌ Red = Error (klik untuk detail)

### View Live Site:
Repository → About (kanan atas) → ⚙️ → centang "Use GitHub Pages" → Save

Akan muncul link di sidebar kanan.

---

## 🎨 Custom Domain (Optional)

Jika punya domain sendiri (misal: `funframe.studio`):

1. Beli domain di Namecheap/GoDaddy/Cloudflare
2. Update DNS records:
   ```
   Type: CNAME
   Name: www
   Value: USERNAME.github.io
   TTL: Auto
   ```
3. GitHub Settings → Pages → Custom domain → Masukkan domain
4. Tunggu 24 jam untuk DNS propagation

---

## 📱 QR Code untuk Mobile Testing

Generate QR code dari link GitHub Pages Anda:
1. Buka: https://www.qr-code-generator.com/
2. Paste link GitHub Pages
3. Download QR code
4. Scan dengan HP untuk instant access!

---

## ✅ Post-Deploy Checklist

Setelah deploy, test ini semua:

- [ ] Website terbuka tanpa error
- [ ] Splash screen muncul
- [ ] Camera works (desktop & mobile)
- [ ] Semua 9 layouts berfungsi
- [ ] Photo editor bekerja
- [ ] Download foto berfungsi
- [ ] Music player bekerja
- [ ] Dark mode toggle
- [ ] Language toggle
- [ ] Responsive di mobile
- [ ] No console errors (F12)

Jika semua ✅, congratulations! 🎉

---

## 🚀 Next Level

### Analytics (Optional):
Tambahkan Google Analytics untuk tracking visitors:
1. Buat Google Analytics account
2. Dapatkan tracking ID
3. Tambahkan script ke `index.html` sebelum `</head>`

### PWA (Optional):
Jadikan Progressive Web App (install ke homescreen):
1. Tambahkan `manifest.json`
2. Tambahkan service worker
3. User bisa "Add to Home Screen"

### Performance:
Check speed dengan:
- PageSpeed Insights: https://pagespeed.web.dev/
- GTmetrix: https://gtmetrix.com/

---

**Need help?** 
- GitHub Pages docs: https://pages.github.com/
- Git tutorial: https://try.github.io/

---

**Last Updated**: December 2024
**Deployment Platform**: GitHub Pages
**Cost**: 100% FREE ✅
