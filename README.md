# 📸 FUNFRAME STUDIO

> **Your Moment, Your Frame!** - Modern Interactive Digital Photobooth

Sebuah aplikasi web photobooth interaktif dengan 90+ frame kreatif, 9 pilihan layout, live camera, photo editor, dan background music. Fully responsive untuk desktop dan mobile.

---

## ✨ Fitur Utama

### 🎨 Creative Frames
- **90+ Premium Frames** - Korean, Vintage, Y2K, Polaroid, Film, Scrapbook, Newspaper
- **9 Layout Options** - Strip, Grid, Purikura, Spotlight, Editorial, dll
- **Custom Frames** - Admin panel untuk menambah frame sendiri

### 📷 Photobooth
- **Live Camera** dengan mirror mode & flash
- **Countdown Timer** (1-10 detik)
- **Multi-shot Session** (1-4 foto)
- **Retake Individual** photo tanpa restart
- **Gallery Upload** - upload foto dari device

### 💝 LDR Together Mode (NEW!)
- **Remote Photobooth** - Take photos with friends/partner from different locations
- **Room Codes** - Create/join 6-digit room codes
- **Synchronized Countdown** - All members capture at the same time
- **Photo Sharing** - Photos sync across all devices in real-time
- **Works on GitHub Pages** - Powered by Firebase Realtime Database ✅

### ✂️ Photo Editor
- **Filters** - Original, Grayscale, Sepia, Warm, Cool, Vibrant
- **Adjustments** - Brightness, Contrast, Saturation
- **Stickers** - 12 kategori dengan 100+ stickers
- **Text** - Multiple fonts, colors, stroke
- **Zoom & Pan** - Reposition setiap foto
- **Footer Caption** - Custom text di bawah frame

### 💎 Premium Features
- **🎵 Background Music** - Autoplay dengan toggle ON/OFF
- **🌙 Dark Mode** - Toggle light/dark theme
- **🌐 Bilingual** - English & Indonesian
- **📱 Responsive** - Optimized untuk mobile & tablet
- **💾 Instant Download** - PNG & JPG HD quality
- **🎨 Splash Screen** - Elegant welcome page

---

## 🚀 Quick Start

### Local Development

1. **Clone/Download Repository**
   ```bash
   git clone https://github.com/USERNAME/funframe-studio.git
   cd funframe-studio
   ```

2. **Run dengan Live Server**
   - Buka `index.html` dengan Live Server (VS Code extension)
   - Atau gunakan Python:
     ```bash
     python -m http.server 8000
     ```
   - Akses: `http://localhost:8000`

3. **Run dengan Node.js (Optional - untuk LDR mode tanpa Firebase)**
   ```bash
   node server.js
   ```
   - Akses: `http://localhost:3000`

---

## 🌐 Deploy ke GitHub Pages

**Super mudah! Hanya 3 langkah:**

### 1️⃣ Push ke GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPO-NAME.git
git push -u origin main
```

### 2️⃣ Aktifkan GitHub Pages
1. Buka repository di GitHub
2. **Settings** → **Pages**
3. Source: **main** branch, **/ (root)** folder
4. Klik **Save**

### 3️⃣ Akses Website
```
https://USERNAME.github.io/REPO-NAME/
```

**📱 Langsung bisa diakses dari Android & iPhone!**

> **Detail lengkap**: Lihat [DEPLOY_GITHUB.md](DEPLOY_GITHUB.md)

---

## 🔥 Enable LDR Mode di GitHub Pages (Optional)

LDR Together Mode memerlukan backend. Untuk GitHub Pages, gunakan Firebase:

### Quick Setup (5 menit):
1. Buat Firebase project: https://console.firebase.google.com/
2. Enable Realtime Database
3. Copy Firebase config
4. Update `js/ldr-firebase.js` dengan config Anda
5. Uncomment Firebase scripts di `index.html`
6. Deploy!

**📚 Panduan lengkap**: [FIREBASE_QUICKSTART.md](FIREBASE_QUICKSTART.md)

---

## 📱 Mobile Support

### ✅ Berfungsi di:
- Android Chrome 90+
- Android Firefox 90+
- iPhone Safari 14+
- iPad Safari 14+

### ⚠️ Requirements:
- **HTTPS** - Camera API memerlukan secure connection
- GitHub Pages otomatis provide HTTPS ✅
- Allow camera & audio permissions saat pertama kali

---

## 🎯 Layouts Available

1. **Strip 1+4** - 1 hero + 4 vertical strips
2. **Strip 3-Cut** - Classic 3 vertical photos
3. **Grid 2×2** - 4 photos in square grid
4. **Purikura 4-Cut** - Japanese style 2×2
5. **Scrapbook Washi** - Artistic tape aesthetic
6. **Y2K Checker** - Checkerboard pattern
7. **Spotlight** - Circular photo highlights
8. **Editorial Vogue** - Magazine layout
9. **Newspaper** - 1 hero + 3 small with romantic captions

---

## 🗂️ File Structure

```
funframe-studio/
├── index.html              # Main entry point
├── .nojekyll               # GitHub Pages config
├── css/
│   └── styles.css          # All styling (2881 lines)
├── js/
│   ├── app.js              # Main controller & routing
│   ├── camera.js           # Camera & photobooth logic
│   ├── editor.js           # Photo editor with filters
│   ├── frame-renderer.js   # Canvas rendering engine
│   ├── frames-data.js      # 90+ frames database
│   ├── i18n.js             # EN/ID translations
│   ├── illustrations.js    # Mascot & decorations
│   ├── ldr.js              # LDR Mode (Node.js backend)
│   ├── ldr-firebase.js     # LDR Mode (Firebase backend) ⭐NEW
│   ├── music-player.js     # Background music control
│   ├── storage.js          # localStorage wrapper
│   └── admin.js            # Admin frame manager
├── music/
│   └── Foto-kita-blur.mp3  # Background music
├── server.js               # Node.js server (optional)
├── README.md               # This file
├── DEPLOY_GITHUB.md        # Deployment guide
├── FIREBASE_QUICKSTART.md  # Firebase setup (5 min) ⭐NEW
├── FIREBASE_SETUP.md       # Firebase detailed guide ⭐NEW
├── LDR_MODE_GUIDE.md       # LDR feature tutorial
├── LAYOUT_GUIDE.md         # Layout documentation
└── UPDATE_LOG.md           # Changelog
```

---

## 🔧 Configuration

### Admin Frame Management
Akses admin panel untuk menambah/edit frames:
```
1. Klik logo FUNFRAME STUDIO 5x dalam 2 detik
2. Admin panel akan muncul
3. Add/Edit/Delete custom frames
4. Data tersimpan di localStorage
```

### Background Music
Music file: `music/Foto-kita-blur.mp3`
- Ganti file untuk custom music
- Format support: MP3
- Autoplay setelah user klik "Masuk ke Photobooth"

### LDR Mode
**Two options:**

**Option 1: Node.js Server (Local)**
```bash
node server.js
```
Good for local development

**Option 2: Firebase (GitHub Pages)** ⭐RECOMMENDED
```
Follow FIREBASE_QUICKSTART.md
```
Good for production, works anywhere

---

## 🎊 What's New

### v1.1 - Firebase Integration
- ✅ **LDR Mode on GitHub Pages** - Now works without Node.js server!
- ✅ **Firebase Realtime Database** - Backend for remote photobooth
- ✅ **Room Synchronization** - Real-time photo sharing across devices
- ✅ **Mobile LDR Support** - Create/join rooms from phone
- ✅ **Easy Setup** - 5-minute Firebase configuration
- ✅ **100% Free** - Firebase free tier is enough for personal use

---

## 🛠️ Tech Stack

- **Frontend**: Vanilla JavaScript (ES6+)
- **Styling**: Pure CSS3 with CSS Variables
- **Canvas API**: Photo rendering & compositing
- **MediaDevices API**: Camera access
- **Web Audio API**: Sound effects
- **LocalStorage**: Client-side data persistence
- **Firebase**: Realtime Database for LDR mode ⭐NEW
- **Responsive**: Mobile-first design

---

## 📄 License

Free to use for personal projects.

---

## 👨‍💻 Development

### Local Testing
```bash
# Install dependencies (optional, hanya untuk server.js)
npm init -y

# Run development server
node server.js

# Or use any static server
npx serve .
```

### Code Style
- ES6+ JavaScript
- BEM-inspired CSS naming
- Mobile-first responsive
- Progressive enhancement
- No frameworks/libraries (pure vanilla)

---

## 📞 Support

Jika ada masalah saat deploy atau akses di mobile:
1. Cek [DEPLOY_GITHUB.md](DEPLOY_GITHUB.md) - Troubleshooting section
2. Cek [FIREBASE_SETUP.md](FIREBASE_SETUP.md) - LDR setup guide
3. Pastikan menggunakan HTTPS
4. Test di browser terbaru (Chrome 90+, Safari 14+)
5. Clear cache & cookies jika ada masalah
6. Allow camera & audio permissions

---

## 🎉 Credits

**FUNFRAME STUDIO** - Created 2024

Fonts:
- Playfair Display (Google Fonts)
- Plus Jakarta Sans (Google Fonts)
- Fredoka (Google Fonts)
- Caveat (Google Fonts)

Backend:
- Firebase Realtime Database (LDR Mode)

---

**🌟 Jika project ini berguna, jangan lupa star repository!**

---

**Last Updated**: December 2024
**Version**: 1.1 (Firebase LDR Support)
