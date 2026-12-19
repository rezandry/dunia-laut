# Dunia Laut - Progressive Web App (PWA)

Aplikasi ini sudah di-convert menjadi PWA sehingga bisa di-install di home screen baik iOS maupun Android.

## 📱 Cara Install di iOS (iPhone/iPad)

1. Buka aplikasi **Safari**
2. Akses website: https://username.github.io/dunia-laut
3. Tap tombol **Share** (kotak dengan panah ke atas)
4. Scroll ke bawah dan pilih **Add to Home Screen**
5. Ketik nama app (default: "Dunia Laut")
6. Tap **Add**

App sekarang ada di home screen seperti aplikasi native!

## 🤖 Cara Install di Android

### Chrome Browser
1. Buka aplikasi **Chrome**
2. Akses website: https://username.github.io/dunia-laut
3. Tap menu (3 titik) di kanan atas
4. Pilih **Install app** atau **Add to Home Screen**
5. Confirm untuk menambah ke home screen

### Samsung Internet
1. Buka aplikasi **Samsung Internet**
2. Akses website
3. Tap menu → **Add to Home Screen**

## ✨ Fitur PWA

- **📴 Offline Support**: Game bisa dimainkan tanpa internet (dengan cache)
- **⚡ Fast Loading**: Assets di-cache untuk load lebih cepat
- **🏠 Home Screen Icon**: Install seperti aplikasi native
- **🎮 App Shortcuts**: Quick access ke setiap game dari home screen
- **🎨 Custom Theme**: Warna tema custom saat di-install
- **📲 Standalone**: Berjalan fullscreen tanpa address bar

## 📂 File PWA

- `manifest.json` - App metadata, icons, shortcuts
- `sw.js` - Service worker untuk caching & offline support

## 🔄 Update App

Service worker otomatis check update setiap kali app di-open. Update akan di-download di background dan diterapkan saat app di-launch ulang.

## 📋 Browser Support

- ✅ Chrome/Chromium (Android)
- ✅ Safari (iOS 15+)
- ✅ Firefox (dengan limited PWA support)
- ✅ Samsung Internet (Android)
- ✅ Edge (Desktop & Mobile)

## 🎯 Requirements

- HTTPS connection (PWA hanya work di HTTPS)
- Modern browser dengan Service Worker support
- Minimum 1MB storage untuk app cache

---

**Catatan**: Offline mode hanya cache halaman yang sudah dikunjungi. CDN resources (Tailwind CSS, Google Fonts) akan menggunakan cache saat offline jika sudah pernah loaded sebelumnya.
