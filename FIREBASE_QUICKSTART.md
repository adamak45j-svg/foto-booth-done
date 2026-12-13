# ⚡ Firebase Quick Start - LDR Mode

> **5 menit setup untuk enable LDR Mode di GitHub Pages**

---

## 🎯 Goal

Enable LDR Together Mode di GitHub Pages menggunakan Firebase Realtime Database sebagai backend.

---

## 📝 Quick Steps

### 1️⃣ Create Firebase Project (2 min)

1. https://console.firebase.google.com/ → **Add project**
2. Name: `funframe-studio` → **Continue**
3. Disable Google Analytics → **Create project**
4. Wait → **Continue**

### 2️⃣ Setup Database (1 min)

1. Sidebar: **Build** → **Realtime Database**
2. **Create Database**
3. Location: Closest to you (e.g., `asia-southeast1`)
4. Security: **Start in test mode**
5. **Enable**

### 3️⃣ Get Config (1 min)

1. Click ⚙️ → **Project settings**
2. Scroll down → Click Web icon (`</>`)
3. Nickname: `funframe-web` → **Register app**
4. **Copy the firebaseConfig object**:

```javascript
{
  apiKey: "AIzaSy...",
  authDomain: "funframe-studio.firebaseapp.com",
  databaseURL: "https://funframe-studio-default-rtdb....",
  projectId: "funframe-studio",
  storageBucket: "funframe-studio.appspot.com",
  messagingSenderId: "123...",
  appId: "1:123..."
}
```

### 4️⃣ Update Code (1 min)

**File: `js/ldr-firebase.js` (line 10-18)**

Replace:
```javascript
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  // ...
```

With your config:
```javascript
const FIREBASE_CONFIG = {
  apiKey: "AIzaSy...", // YOUR actual values
  authDomain: "funframe-studio.firebaseapp.com",
  databaseURL: "https://funframe-studio-default-rtdb....",
  projectId: "funframe-studio",
  storageBucket: "funframe-studio.appspot.com",
  messagingSenderId: "123...",
  appId: "1:123..."
};
```

**Save file!**

### 5️⃣ Enable Firebase in HTML (30 sec)

**File: `index.html` (bottom, before `</body>`)**

Find these lines (~line 20 from bottom):
```html
<!-- Firebase SDK for LDR Mode (GitHub Pages compatible) -->
<!-- Uncomment these lines after Firebase setup (see FIREBASE_SETUP.md) -->
<!--
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js"></script>
<script defer src="js/ldr-firebase.js"></script>
-->
```

**Uncomment** (remove `<!--` and `-->`):
```html
<!-- Firebase SDK for LDR Mode (GitHub Pages compatible) -->
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js"></script>
<script defer src="js/ldr-firebase.js"></script>
```

Then **comment out** the Node.js version:
```html
<!-- Option 1: Node.js Server (localhost) - Default for local development -->
<!-- <script defer src="js/ldr.js"></script> -->
```

**Save file!**

---

## ✅ Test

### Local Test:
1. Open `index.html` in browser
2. Go to LDR Mode
3. Click **Create Room**
4. Should show: `✅ Room "ABC123" berhasil dibuat!`
5. Open new tab → Join with code
6. Should see: **👥 2 online**

### After GitHub Pages Deploy:
1. Open on 2 devices (PC + phone)
2. Device 1: Create room
3. Device 2: Join room
4. Test countdown sync
5. Photos should sync between devices!

---

## 🐛 Troubleshooting

### ❌ "Firebase not configured"
→ Update `FIREBASE_CONFIG` in `ldr-firebase.js`

### ❌ "Firebase SDK not loaded"
→ Uncomment Firebase scripts in `index.html`

### ❌ Permission denied
→ Firebase Console → Database → Rules:
```json
{
  "rules": {
    "rooms": {
      "$roomCode": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```
Click **Publish**

---

## 💰 Cost

**100% FREE** for typical usage:
- 1 GB storage (plenty for text data)
- 10 GB/month bandwidth
- 100 concurrent connections

Personal photobooth use = FREE FOREVER ✅

---

## 🚀 Deploy

After Firebase setup:
```bash
git add .
git commit -m "Enable Firebase LDR mode"
git push origin main
```

GitHub Pages will auto-deploy in 1-2 minutes.

**LDR Mode now works on mobile!** 📱💝

---

## 📚 Full Documentation

For detailed setup and security:
- **FIREBASE_SETUP.md** - Complete guide with security
- Firebase Console: https://console.firebase.google.com/

---

**Setup Time**: 5 minutes
**Cost**: FREE ✅
**Works on**: GitHub Pages, Mobile, Desktop
