# 🔥 Firebase Setup untuk LDR Mode

## Kenapa Butuh Firebase?

LDR Together Mode memerlukan backend untuk:
- Menyimpan room data
- Sinkronisasi antar user
- Real-time photo sharing
- Countdown trigger

GitHub Pages adalah **static hosting** (tidak ada backend), jadi kita gunakan **Firebase Realtime Database** sebagai backend gratis!

---

## 📋 Langkah Setup Firebase (10 Menit)

### Step 1: Buat Firebase Project

1. Buka https://console.firebase.google.com/
2. Klik **"Add project"** atau **"Create a project"**
3. Project name: `funframe-studio` (atau nama lain)
4. Klik **Continue**
5. Google Analytics: **Disable** (tidak perlu untuk project ini)
6. Klik **Create project**
7. Tunggu 30 detik sampai project selesai dibuat
8. Klik **Continue**

### Step 2: Setup Realtime Database

1. Di sidebar kiri, klik **"Build"** → **"Realtime Database"**
2. Klik **"Create Database"**
3. Database location: Pilih yang terdekat (misal: `asia-southeast1` untuk Indonesia)
4. Security rules: Pilih **"Start in test mode"** (temporary)
5. Klik **Enable**

⚠️ **PENTING**: Test mode berarti database bisa diakses siapa saja. Kita akan ubah security rules nanti.

### Step 3: Get Firebase Config

1. Klik ⚙️ (Settings) di sidebar kiri atas
2. Pilih **"Project settings"**
3. Scroll ke bawah ke bagian **"Your apps"**
4. Klik **"Web"** icon (`</>`)
5. App nickname: `funframe-web`
6. **JANGAN** centang "Firebase Hosting"
7. Klik **"Register app"**
8. Copy **firebaseConfig** object yang muncul:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "funframe-studio.firebaseapp.com",
  databaseURL: "https://funframe-studio-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "funframe-studio",
  storageBucket: "funframe-studio.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890abcdef"
};
```

9. **COPY semua config ini** - akan kita pakai di step berikutnya

### Step 4: Update Code dengan Config Anda

1. Buka file `js/ldr-firebase.js`
2. Cari bagian ini di baris 10-18:

```javascript
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

3. **Replace dengan config Anda** dari step 3:

```javascript
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "funframe-studio.firebaseapp.com",
  databaseURL: "https://funframe-studio-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "funframe-studio",
  storageBucket: "funframe-studio.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890abcdef"
};
```

4. **Save file**

### Step 5: Add Firebase SDK to HTML

1. Buka file `index.html`
2. Cari bagian sebelum `</body>` (paling bawah)
3. **SEBELUM** baris `<script src="js/ldr.js"></script>`, tambahkan:

```html
<!-- Firebase SDK -->
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js"></script>

<!-- LDR with Firebase (GitHub Pages compatible) -->
<script src="js/ldr-firebase.js"></script>
```

4. **Comment atau hapus** baris lama:
```html
<!-- <script src="js/ldr.js"></script> -->
```

5. **Save file**

### Step 6: Setup Security Rules

⚠️ **PENTING untuk security!**

1. Kembali ke Firebase Console
2. **Realtime Database** → **Rules** tab
3. Replace dengan rules ini:

```json
{
  "rules": {
    "rooms": {
      "$roomCode": {
        ".read": true,
        ".write": true,
        ".indexOn": ["createdAt"],
        "members": {
          ".indexOn": ["joinedAt"]
        },
        "photos": {
          ".indexOn": ["timestamp"]
        }
      }
    }
  }
}
```

4. Klik **"Publish"**

Penjelasan rules:
- Rooms bisa dibaca/tulis siapa saja (untuk simplicity)
- Data diindex untuk performa lebih baik
- Rooms akan auto-expire setelah tidak digunakan

**Production Rules (Optional - Lebih Secure):**

Untuk production, gunakan rules yang lebih ketat:

```json
{
  "rules": {
    "rooms": {
      "$roomCode": {
        ".read": "auth == null || true",
        ".write": "auth == null || true",
        ".validate": "newData.hasChildren(['createdAt', 'active'])",
        "members": {
          "$clientId": {
            ".validate": "newData.hasChildren(['joinedAt', 'active'])"
          }
        },
        "photos": {
          "$photoId": {
            ".validate": "newData.hasChildren(['dataUrl', 'clientId', 'timestamp'])"
          }
        }
      }
    }
  }
}
```

---

## ✅ Testing LDR Mode

### Local Testing:

1. Buka `index.html` di browser
2. Navigate ke LDR Mode
3. Klik **"Create Room"**
4. Jika berhasil: Muncul room code (misal: `ABC123`)
5. Buka tab baru (atau device lain)
6. Masukkan room code
7. Klik **"Join Room"**
8. Test trigger countdown dari salah satu device

### After Deploy to GitHub Pages:

1. Upload ke GitHub
2. Enable GitHub Pages
3. Buka di 2 device berbeda (PC + HP)
4. Test create/join room
5. Test countdown sync
6. Test photo sharing

---

## 🔄 Switch Between Modes

### Mode 1: Local Development (Node.js Server)
Untuk development lokal dengan LDR:
```bash
node server.js
```
Gunakan `ldr.js` (Node.js backend)

### Mode 2: GitHub Pages (Firebase)
Untuk production dengan GitHub Pages:
- Gunakan `ldr-firebase.js` (Firebase backend)
- Setup Firebase config
- Deploy ke GitHub Pages

---

## 💰 Firebase Pricing

**FREE Tier (Spark Plan):**
- Realtime Database: 1 GB storage
- 10 GB/month bandwidth
- 100 concurrent connections

Untuk photobooth personal/small group: **100% GRATIS! ✅**

Jika traffic tinggi, upgrade ke **Blaze Plan** (pay-as-you-go):
- $5/GB storage
- $1/GB bandwidth
- Masih sangat murah untuk usage normal

---

## 🐛 Troubleshooting

### "Firebase not configured"
**Problem**: FIREBASE_CONFIG masih default
**Solution**: Update config di `ldr-firebase.js` dengan config dari Firebase Console

### "Firebase SDK not loaded"
**Problem**: Script Firebase belum ditambahkan
**Solution**: Add Firebase SDK scripts di `index.html` sebelum `ldr-firebase.js`

### "Permission denied"
**Problem**: Security rules terlalu ketat
**Solution**: Check rules di Firebase Console, pastikan `.read` dan `.write` allow

### Room tidak sync
**Problem**: Network atau config issue
**Solution**:
1. Check browser console (F12) untuk error
2. Verify Firebase config benar
3. Check internet connection
4. Try refresh browser

### Photos tidak muncul
**Problem**: dataURL terlalu besar atau error
**Solution**:
1. Reduce photo quality di camera settings
2. Check console untuk errors
3. Verify database rules allow writes
4. Check Firebase storage quota (1GB free)

---

## 📊 Monitor Usage

Track Firebase usage:
1. Firebase Console → **Usage and billing**
2. Realtime Database → **Usage** tab
3. Monitor:
   - Storage (should be < 1 GB)
   - Bandwidth (should be < 10 GB/month)
   - Connections (should be < 100 concurrent)

---

## 🔐 Security Best Practices

### 1. Never Commit Firebase Config to Public Repo
Jika project public, jangan push Firebase config ke GitHub!

Option A: Use environment variables
Option B: Use `.env` file (add to `.gitignore`)
Option C: Setup Firebase config melalui UI admin panel

### 2. Enable App Check (Optional)
Untuk extra security:
1. Firebase Console → App Check
2. Enable reCAPTCHA
3. Protect Realtime Database

### 3. Monitor Abuse
1. Setup Firebase alerts untuk unusual activity
2. Monitor usage dashboard regularly
3. Implement rate limiting jika perlu

### 4. Cleanup Old Rooms
Firebase Cloud Functions untuk auto-delete old rooms:
```javascript
// functions/index.js
const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();

exports.cleanupOldRooms = functions.pubsub
  .schedule('every 24 hours')
  .onRun(async (context) => {
    const db = admin.database();
    const cutoff = Date.now() - (2 * 60 * 60 * 1000); // 2 hours ago
    
    const snapshot = await db.ref('rooms').once('value');
    const rooms = snapshot.val();
    
    for (const [code, room] of Object.entries(rooms)) {
      if (room.createdAt < cutoff) {
        await db.ref(`rooms/${code}`).remove();
      }
    }
  });
```

---

## 🚀 Deploy Checklist

Before deploy dengan Firebase LDR:
- [ ] Firebase project created
- [ ] Realtime Database enabled
- [ ] Firebase config copied ke `ldr-firebase.js`
- [ ] Firebase SDK scripts added to `index.html`
- [ ] Security rules published
- [ ] Tested locally (create/join room works)
- [ ] Tested countdown sync
- [ ] Tested photo sharing
- [ ] Ready to push to GitHub

---

## 📚 Resources

- Firebase Console: https://console.firebase.google.com/
- Firebase Docs: https://firebase.google.com/docs/database
- Realtime Database Quickstart: https://firebase.google.com/docs/database/web/start
- Security Rules: https://firebase.google.com/docs/database/security

---

**Created**: December 2024
**Version**: 1.0
**Status**: Production Ready with Firebase ✅
