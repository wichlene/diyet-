# Tabak - ücretsiz kalori takibi

Türk yemeklerini de içeren, reklamla desteklenen ücretsiz bir kalori takip uygulaması (Capacitor + HTML).

## APK nasıl alınır

1. Bu klasördeki dosyaları GitHub'daki deponun `main` dalına yükle.
2. Deponun **Actions** sekmesinde "APK derle" işi kendiliğinden başlar (yaklaşık 5-10 dakika).
3. İş yeşil tik alınca içine gir, sayfanın altındaki **Artifacts** bölümünden `tabak-apk` dosyasını indir.
4. Zip'i aç, `app-debug.apk` dosyasını telefona at ve kur (telefon "bilinmeyen kaynak" izni isteyebilir).

## Dosyalar

- `www/index.html` - uygulamanın tamamı (ekranlar, yemek listesi, hesaplama)
- `capacitor.config.json` - uygulama adı ve paket kimliği (`com.tabakapp.kalori`)
- `android/` - Android projesi
- `.github/workflows/apk.yml` - GitHub'ın APK'yı otomatik derlemesi için ayar

## Yayından önce değiştirilecekler

- **Paket kimliği:** `capacitor.config.json` içindeki `appId` ve `android/app/build.gradle` içindeki `applicationId` / `namespace`. Google Play'e yüklendikten sonra değiştirilemez.
- **AdMob:** Şu an Google'ın test reklam kimlikleri kullanılıyor. Kendi AdMob hesabındaki kimlikleri
  `android/app/src/main/AndroidManifest.xml` (uygulama kimliği) ve `www/index.html` içindeki `AD_BANNER_ID` alanına yaz, `AD_TESTING` değerini `false` yap.
- **Google Play için imzalı AAB:** Play Store'a APK değil imzalı `.aab` yüklenir. Bu adımı yayın aşamasında ekleyeceğiz.

Kalori değerleri yaklaşıktır. Barkod verileri Open Food Facts'ten (açık veritabanı) gelir.
