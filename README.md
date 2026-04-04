# Sermenli Sigorta CRM

## Kurulum (4 adim)

### 1. Bagımlilıkları yukle
```bash
npm install
```

### 2. Ortam degiskenlerini ayarla
```bash
cp .env.example .env
```
Sonra .env dosyasını ac ve DATABASE_URL ile NEXTAUTH_SECRET degerlerini doldur.

### 3. Veritabanını hazırla
```bash
npm run db:push
npm run db:seed    # demo verisi yukler (opsiyonel)
```

### 4. Uygulamayi baslat
```bash
npm run dev
```
Tarayicida: http://localhost:3000
Demo giris: admin@sermenli.com / admin123

---

## Offline (PWA) Kullanim

Bu uygulama PWA (Progressive Web App) olarak calışır.

**Telefona/Bilgisayara Yukleme:**
- Chrome/Edge: Adres cubugundaki "Yukle" veya "Uygulamayı yukle" dugmesine tikla
- Safari (iPhone): Paylasım menüsünden "Ana Ekrana Ekle"yi sec
- Yüklendikten sonra internet olmadan da verileri gorebilirsin

**Offline Davranis:**
- Daha once ziyaret ettigin sayfalar cache'den acilır
- Son gorülen veriler gosterilir
- Yeni veri eklemek/silmek için internet gerekir

---

## Ozellikler
- Musteri CRUD (ekle/listele/duzenle/sil)
- Police takibi (BES, Hayat, Saglik, Trafik, Kasko)
- Renk kodlu police bitis tarihleri (kırmızı/turuncu/yesil)
- Dashboard: istatistikler, pie chart, yaklasan dogumgunleri & yenilemeler
- Gelismis filtreleme (sehir, urun tipi, sirket, cocuk durumu)
- Excel export / import (upsert destekli)
- Mobil uyumlu responsive tasarim
- PWA: Ana ekrana ekle, offline destek, push notification hazır
