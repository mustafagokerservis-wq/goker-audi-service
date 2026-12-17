# Mustafa GÖKER Audi & VAG Service

İkitelli OSB, Bağcılar Güngören Sanayi Sitesi 8. Blok No: 32 — Özel Audi, Porsche, Volkswagen, Škoda, SEAT ve Cupra Servisi kurumsal web sitesi.

## Teknolojiler
- **React 19 + TypeScript + Vite 6**
- **Tailwind CSS v4**
- **React Router v7** & **Framer Motion**
- **Canlı Randevu Kilidi:** 30 dakikalık slotlar (`Pzt–Cum 08:30–21:30`, `Cmt 08:30–19:30`), PHP atomik dosya kilidi (`public/api/booking-slots.php`) + opsiyonel harici API (`VITE_BOOKING_SLOTS_API_URL`)

---

## Yerel Geliştirme ve Build

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ klasörüne production çıktısı üretir
```

---

## Yayınlama Seçenekleri

### 1. GitHub + Vercel / Netlify / Cloudflare Pages (Otomatik Yayın)
1. Bu klasördeki dosyaları GitHub deponuza yükleyin (`node_modules` hariç).
2. Vercel / Netlify / Cloudflare Pages üzerinden GitHub deponuzu seçin:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. SPA yönlendirmeleri `vercel.json` ve `public/_redirects` ile hazırdır.

### 2. Kendi Hostinginiz (cPanel / Plesk — Canlı PHP Randevu Kilidi Dahil)
1. `npm run build` çalıştırın.
2. `dist/` klasörünün **içindeki tüm dosya ve klasörleri** (`.htaccess`, `index.html`, `api/`, `assets/`, `images/`, `videos/`, `robots.txt`) hosting panelindeki `public_html` (veya `httpdocs`) içine yükleyin.
3. `/randevu` sayfasında tarihlerin üstünde yeşil **"Canlı Müsaitlik"** rozeti görünür ve alınan saatler tüm cihazlarda otomatik **Dolu** olarak kilitlenir.

---

## Yayın Sonrası Küçük Kontrol
Alan adınız aktif olduğunda `index.html` içindeki `og:image` etiketini tam alan adınızla güncelleyin (ör. `https://mustafagokerservis.com/images/gallery/gmaps-tabela.jpg`).
