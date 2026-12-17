import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  Cog,
  ExternalLink,
  Flame,
  MapPin,
  Star,
  Wrench,
} from 'lucide-react'
import { Hero } from '../components/Hero'
import { OemBrandsStrip } from '../components/OemBrandsStrip'
import { WorkshopReelsSection } from '../components/WorkshopReelsSection'
import { CorporateReferencesStrip } from '../components/CorporateReferencesStrip'
import { AboutWhoWeAreSection } from '../components/AboutWhoWeAreSection'
import { SocialMediaBand } from '../components/SocialMediaBand'
import { GOOGLE_REVIEWS } from '../data/services'
import { SITE_CONFIG } from '../config/site'

const FEATURED_SERVICES = [
  {
    id: 'periyodik-bakim',
    icon: Wrench,
    title: 'Periyodik Bakım & Yağ Servisi',
    desc: 'Üretici onaylı LongLife motor yağları, orijinal/OEM filtre setleri ve 12 maddelik kapsamlı kontrol.',
    meta: '1.5 – 2 Saat',
  },
  {
    id: 'stronic-sanziman',
    icon: Cog,
    title: 'S-Tronic & DSG Şanzıman',
    desc: 'DL501, DL382, DQ200 ve DQ381 şanzıman yağı değişimi, mekatronik, kavrama-volan ve ODIS temel ayar.',
    meta: '3 – 6 Saat',
  },
  {
    id: 'motor-mekanik',
    icon: Flame,
    title: 'Motor Mekanik & Onarım',
    desc: 'Triger zincir/kayış seti, devirdaim, turbo, enjektör ve soğutma sistemi onarımlarında garantili işçilik.',
    meta: 'Faturalı & Garantili',
  },
]

export function HomePage() {
  const featuredReviews = GOOGLE_REVIEWS.slice(0, 3)

  return (
    <div className="bg-white text-[#0A0A0A]">
      {/* 1. Sunlit Hero + 4-Col Trust Bar */}
      <Hero />

      {/* 2. Core Services + Integrated Free ODIS Bar */}
      <section className="border-b border-[#E4E6EB] bg-[#F6F7F9] py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
                Yalnızca Audi ve VAG Grubu Uzmanlığı
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4A4A4F] sm:text-base">
                Tüm hizmet kapsamımız ve kilometreye göre bakım planlayıcı için Hizmetler sayfamızı
                inceleyebilirsiniz.
              </p>
            </div>
            <Link to="/hizmetler" className="audi-text-cta shrink-0 text-sm">
              <span>Tüm Hizmetler &amp; KM Bakım Planlayıcı</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Integrated Free ODIS Bar (Top Highlight) */}
          <div className="audi-card mt-7 grid items-center gap-6 p-6 sm:p-7 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#BB0A30]/10 px-3 py-1 text-[11px] font-semibold text-[#BB0A30] shadow-[inset_0_0_0_1px_rgba(187,10,48,0.25)]">
                <span>Ücretsiz Diyagnostik</span>
              </div>
              <h3 className="mt-2.5 font-display text-xl font-medium text-[#0A0A0A] sm:text-2xl">
                Ücretsiz ODIS Arıza Tespiti &amp; Lift Kontrolü
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A4A4F]">
                Fabrika seviyesi ODIS cihazıyla tüm kontrol ünitelerini tarayıp liftte birlikte
                inceliyoruz. Onarım yaptırma zorunluluğu yoktur.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#0A0A0A]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#BB0A30]" />
                  ODIS Tüm Modül Taraması
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#BB0A30]" />
                  Net Yazılı Teklif
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#BB0A30]" />
                  Çıkan Eski Parça Gösterimi
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 lg:col-span-4 lg:items-end">
              <Link
                to="/randevu?hizmet=odis-diyagnostik"
                className="audi-btn-primary w-full sm:w-auto"
              >
                <span>Ücretsiz Tespit Randevusu</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {FEATURED_SERVICES.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  className="audi-card flex flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:p-7"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F7F9] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-medium leading-7 text-[#0A0A0A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A4A4F]">{item.desc}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E4E6EB] pt-4">
                    <span className="text-xs text-[#6B7280]">{item.meta}</span>
                    <Link to={`/randevu?hizmet=${item.id}`} className="audi-text-cta text-xs">
                      <span>Randevu Al</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Original & OEM Supplier Brand Logos */}
      <OemBrandsStrip compact />

      {/* 4. Vertical 9:16 Workshop Videos (Reels) */}
      <WorkshopReelsSection />

      {/* 5. Real Google Reviews + Workshop & Corporate References */}
      <section className="border-b border-[#E4E6EB] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#0A0A0A]">
                <span className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <span>
                  5 üzerinden {SITE_CONFIG.googleRating} yıldız · Güncel Google Maps Değerlendirmeleri
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-medium text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
                Gerçek Müşteri Yorumları &amp; Atölyemiz
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <Link to="/hakkimizda" className="audi-text-cta text-sm">
                <span>Tüm Yorumlar, Fotoğraflar &amp; Referanslar</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.mapsProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#4A4A4F] transition-colors hover:text-[#0A0A0A]"
              >
                <span>Google’da Gör</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* 3 Verbatim Google Reviews */}
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {featuredReviews.map((review) => (
              <article key={review.name} className="audi-card flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[#6B7280]">{review.date}</span>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#4A4A4F]">“{review.quote}”</p>
                </div>

                <div className="mt-4 border-t border-[#E4E6EB] pt-3.5">
                  <div className="text-sm font-medium text-[#0A0A0A]">{review.name}</div>
                  <div className="mt-0.5 text-xs text-[#6B7280]">{review.serviceTag}</div>
                </div>
              </article>
            ))}
          </div>

          {/* Real Workshop Photos + Corporate References Strip */}
          <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              <div className="aspect-[4/3] max-h-[260px] w-full overflow-hidden rounded-[20px] bg-white shadow-[inset_0_0_0_1px_#E4E6EB]">
                <img
                  src="/images/gallery/gmaps-tabela.jpg"
                  alt="Mustafa Göker Audi ve VAG Servisi İkitelli OSB dış tabela"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="aspect-[4/3] max-h-[260px] w-full overflow-hidden rounded-[20px] bg-white shadow-[inset_0_0_0_1px_#E4E6EB]">
                <img
                  src="/images/showcase/real-workshop-light.jpg"
                  alt="Mustafa Göker Özel Servis atölye içi lift ve araçlar"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="audi-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#0A0A0A]">
                  <Building2 className="h-4 w-4 text-[#BB0A30]" />
                  <span>Referanslar &amp; Kurumsal Filo</span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-medium text-[#0A0A0A]">
                  İkitelli OSB’de Güvenilir Atölye, Şeffaf İşçilik
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4A4F]">
                  Bireysel Audi ve VAG sahiplerinin yanı sıra şirket filoları için faturalı, kayıtlı ve
                  hızlı teslimatlı bakım hizmeti sunuyoruz.
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <Link to="/hakkimizda" className="audi-btn-primary flex-1">
                  <span>Referanslar &amp; Galeri</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/iletisim" className="audi-btn-secondary">
                  <MapPin className="h-4 w-4" />
                  <span>Yol Tarifi</span>
                </Link>
              </div>
            </div>
          </div>

          <CorporateReferencesStrip compact />
        </div>
      </section>

      {/* 6. Biz Kimiz? (Yetkili Servis Tecrübesi & Teknik Ekip) */}
      <AboutWhoWeAreSection surface="gray" showAboutCta />

      {/* 7. Social Media & Quick Chassis Quote Band */}
      <SocialMediaBand />
    </div>
  )
}
