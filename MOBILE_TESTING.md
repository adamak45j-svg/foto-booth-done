# 📱 Mobile Testing Guide

## Testing FUNFRAME STUDIO di Android & iPhone

### ✅ Checklist Testing

#### 1. Splash Screen
- [ ] Splash screen muncul dengan animasi smooth
- [ ] Tombol "Masuk ke Photobooth" klik berfungsi
- [ ] Fade out animation smooth
- [ ] Particles animation terlihat (jika device support)

#### 2. Camera Access
- [ ] Permission popup muncul untuk camera
- [ ] Camera preview terlihat jelas
- [ ] Mirror mode berfungsi (flip horizontal)
- [ ] Switch camera (front/back) berfungsi (Android)
- [ ] Countdown timer terlihat jelas
- [ ] Flash effect terlihat saat capture
- [ ] Shutter sound terdengar (jika sound enabled)

#### 3. Photo Capture
- [ ] Single shot capture berfungsi
- [ ] Multi-shot (4 photos) berfungsi
- [ ] Retake individual photo berfungsi
- [ ] Gallery upload berfungsi
- [ ] Photo preview terlihat jelas di slots

#### 4. Layouts
Test semua 9 layouts:
- [ ] Strip 1+4
- [ ] Strip 3-Cut  
- [ ] Grid 2×2
- [ ] Purikura 4-Cut
- [ ] Scrapbook Washi
- [ ] Y2K Checker
- [ ] Spotlight
- [ ] Editorial Vogue
- [ ] Newspaper (dengan romantic captions)

#### 5. Photo Editor
- [ ] Filters dapat dipilih dan terlihat efeknya
- [ ] Brightness/Contrast/Saturation slider smooth
- [ ] Stickers dapat ditambahkan
- [ ] Text dapat ditambahkan
- [ ] Zoom & pan berfungsi (pinch gesture)
- [ ] Delete sticker/text berfungsi

#### 6. Background Music
- [ ] Music button terlihat di navbar
- [ ] Klik Music button memulai musik
- [ ] Music ON/OFF toggle berfungsi
- [ ] Volume terdengar jelas (30%)
- [ ] Music loop tanpa gap

#### 7. Download
- [ ] Download PNG berfungsi
- [ ] Download JPG berfungsi  
- [ ] File tersimpan di device
- [ ] Filename sesuai format
- [ ] Image quality bagus (HD)

#### 8. Navigation
- [ ] Semua nav buttons responsive
- [ ] Mobile menu toggle berfungsi
- [ ] Page transitions smooth
- [ ] Scroll smooth
- [ ] No horizontal scroll (responsive)

#### 9. Theme & Language
- [ ] Dark mode toggle berfungsi
- [ ] Light mode toggle berfungsi
- [ ] Theme tersimpan setelah reload
- [ ] Language toggle (EN/ID) berfungsi
- [ ] Semua teks ter-translate dengan benar

#### 10. Responsive Design
Portrait mode:
- [ ] Layout tidak broken
- [ ] Text readable
- [ ] Buttons tidak terlalu kecil
- [ ] Camera preview full width
- [ ] No text overflow

Landscape mode:
- [ ] Layout adapt dengan baik
- [ ] Camera preview tidak distorted
- [ ] Navbar tetap visible
- [ ] Controls tetap accessible

---

## 🔍 Common Issues & Solutions

### Camera tidak muncul
**Problem**: Black screen atau "Camera not available"
**Solutions**:
1. Pastikan menggunakan HTTPS (GitHub Pages ✅)
2. Check browser permissions:
   - Android Chrome: Settings > Site Settings > Camera
   - iPhone Safari: Settings > Safari > Camera
3. Reload page dan allow permission lagi
4. Try different browser (Chrome, Safari, Firefox)
5. Restart browser/device

### Music tidak play
**Problem**: Klik Music button tapi tidak ada suara
**Solutions**:
1. Normal di first visit (browser autoplay policy)
2. Klik Music button setelah masuk site
3. Check device volume (tidak silent mode)
4. Try dengan headphone/speaker
5. File music harus ada di `music/` folder

### Download tidak bekerja
**Problem**: Klik download tapi file tidak tersimpan
**Solutions**:
1. Check storage permission
2. Android: Allow file access
3. iPhone: Check Downloads folder di Files app
4. Try different browser
5. Clear browser cache

### Layout broken di landscape
**Problem**: Element overlap atau overflow
**Solutions**:
1. Rotate ke portrait mode
2. Zoom out browser (-)
3. Update CSS media queries jika perlu
4. Some layouts optimized for portrait

### Slow performance
**Problem**: Lag saat capture atau edit
**Solutions**:
1. Close background apps
2. Clear browser cache
3. Use lighter frame (simple design)
4. Reduce photo count (1-2 instead of 4)
5. Disable filters if too slow

---

## 📊 Browser Compatibility

### ✅ Fully Supported
- **Android Chrome 90+** - Recommended
- **Android Firefox 90+** - Good
- **iPhone Safari 14+** - Recommended
- **iPad Safari 14+** - Excellent

### ⚠️ Partial Support
- **Android Chrome 80-89** - Works but slower
- **iPhone Safari 13** - Works but no some features
- **Samsung Internet 14+** - Works but need testing

### ❌ Not Supported
- **Android Chrome < 80** - Camera API limited
- **iPhone Safari < 13** - MediaDevices not supported
- **Opera Mini** - No camera access
- **UC Browser** - Limited API support

---

## 🧪 Testing Devices

### Recommended Test Devices:

**Android:**
- Samsung Galaxy S21+ (Android 12+)
- Google Pixel 6 (Android 12+)
- Xiaomi Redmi Note 11 (Android 11+)
- OnePlus 9 (Android 11+)

**iOS:**
- iPhone 12/13/14 (iOS 15+)
- iPhone SE 2022 (iOS 15+)
- iPad Air 4th gen (iPadOS 15+)
- iPad Pro 2021 (iPadOS 15+)

---

## 📝 Testing Checklist Template

```
Device: __________________
OS Version: __________________
Browser: __________________
Date: __________________

[ ] Splash screen loads
[ ] Camera works
[ ] Capture works
[ ] All 9 layouts render
[ ] Editor works
[ ] Music plays
[ ] Download works
[ ] Navigation smooth
[ ] Theme toggle works
[ ] Language toggle works
[ ] Responsive design OK
[ ] No console errors

Issues found:
_______________________________
_______________________________
_______________________________
```

---

## 🚀 Performance Benchmarks

Target metrics untuk mobile:
- **Page Load**: < 3 seconds
- **Camera Init**: < 2 seconds
- **Photo Capture**: < 500ms
- **Filter Apply**: < 300ms
- **Canvas Render**: < 1 second
- **Download Generate**: < 2 seconds

Jika lebih lambat dari target, consider optimization.

---

## 🔐 Security & Privacy

### Data Storage:
- ✅ Semua foto disimpan di client-side (localStorage)
- ✅ Tidak ada upload ke server
- ✅ User photos tidak dikirim ke internet
- ✅ Frame data tersimpan di localStorage
- ✅ Preferences tersimpan di localStorage

### Permissions:
- **Camera**: Required untuk photobooth
- **Microphone**: Optional (untuk shutter sound)
- **Storage**: Auto-granted untuk download

### Privacy:
- No tracking/analytics
- No cookies (except localStorage)
- No external API calls (except fonts)
- Fully client-side processing

---

**Last Updated**: December 2024
**Tested on**: Android 12+, iOS 15+
