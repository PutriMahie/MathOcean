# Panduan membuat APK Android
1. Install Node.js LTS, Android Studio, dan Android SDK.
2. Buka terminal pada folder `frontend`, lalu jalankan `npm install`.
3. Uji aplikasi dengan `npm run dev`; untuk produksi jalankan `npm run build`.
4. Tambahkan platform Android satu kali: `npx cap add android`.
5. Setiap ada perubahan web, jalankan `npx cap sync android`.
6. Buka project Android: `npx cap open android`.
7. Di Android Studio, tunggu Gradle selesai, lalu pilih **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
8. Lokasi APK biasanya `frontend/android/app/build/outputs/apk/debug/app-debug.apk`.

Catatan:
- Perintah Capacitor dijalankan dari folder `frontend`.
- Untuk backend online, gunakan alamat HTTPS yang dapat diakses ponsel. `localhost` di ponsel
  menunjuk ke ponsel itu sendiri, bukan komputer.
- Jangan masukkan kunci rahasia Supabase service-role atau AI ke aplikasi frontend.
- APK debug cocok untuk uji coba, bukan distribusi rilis.
