# Günlük Gider & Bütçe Takip Paneli

Tarayıcıda çalışan, build adımı gerektirmeyen modüler (native ES modules) gider takip uygulaması.
Veriler `localStorage`'da tutulur; sunucu/veritabanı yoktur.

## Çalıştırma
ES modülleri `file://` ile çalışmaz, yerel bir sunucu gerekir:

```bash
npm run dev          # veya: python3 -m http.server 8000
npm test             # birim testleri (Node 20+)
```

## Yapı
```
index.html                 Sadece iskelet (HTML + Tailwind/Lucide CDN)
assets/tailwind-config.js  Tailwind CDN ayarı
src/
  main.js                  Başlangıç + olay bağlama (data-action yönlendirmesi)
  state.js                 Tek durum nesnesi
  selectors.js             Duruma/DOM'a göre türetilmiş veriler (filtre, ay, hafta)
  config/constants.js      Anahtarlar, kategori renkleri, Türkçe ay/gün adları
  utils/                   Saf yardımcılar: date.js, format.js
  services/                storage.js (localStorage), sampleData.js
  features/                expenses.js (ekle/düzenle/sil), navigation.js (ay/hafta/filtre),
                           charity.js (ay sonu hatırlatıcı), exportCsv.js
  ui/                      render.js + weeklyChart / summaryCards / categoryBars /
                           expenseTable / modal / toast / icons
tests/                     node:test ile birim testleri
```

## Yeni özellik eklerken
- Yeni bir buton: HTML'e `data-action="ad"` ekle, `src/main.js` içindeki `ACTIONS` tablosuna işleyiciyi yaz.
- Yeni bir görünüm bloğu: `src/ui/` altına `renderX()` ekle, `render.js` içinde çağır.
- Veri katmanını değiştirmek (ör. Supabase): sadece `src/services/storage.js` dosyasına dokun.

## Yayınlama (Vercel)
Framework Preset: **Other**, build komutu boş, çıktı dizini `.`

# Bu kuralın devreye gireceği an, uygulamayı canlı (bulut) Supabase projesine bağlayacağımız adım. O zaman şunlar geçerli olacak:
- Koda sadece Project URL ve publishable (anon) key girer. İkisi de herkese açık olabilir, veriyi RLS politikaları korur.
- Secret / service_role anahtarı hiçbir dosyaya yazılmaz. Sunucu tarafında gerekirse Vercel'in Environment Variables bölümüne konur.
- Terminal çıktısı yapıştırırken, canlı projeye ait bir Secret satırı varsa o satırı sil.
- Yanlışlıkla bir yere sızdırırsan Supabase panelinde Project Settings → API bölümünden anahtarı yenile. 