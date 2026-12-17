import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  Camera,
  ChevronDown,
  Cpu,
  ExternalLink,
  FileCheck2,
  Maximize2,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { AboutWhoWeAreSection } from '../components/AboutWhoWeAreSection'
import { OemBrandsStrip } from '../components/OemBrandsStrip'
import { CorporateReferencesStrip } from '../components/CorporateReferencesStrip'
import { SocialMediaBand } from '../components/SocialMediaBand'
import { CORPORATE_REFERENCES, FAQS, GOOGLE_REVIEWS } from '../data/services'
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site'

const PILLARS = [
  {
    icon: FileCheck2,
    title: 'Yazılı Teklif & Şeffaf İş Emri',
    description:
      'Her araç kayıt altına alınır; değişecek parçalar ve işçilik kalemleri işlem öncesinde onayınıza sunulur.',
  },
  {
    icon: Camera,
    title: 'Fotoğraflı Süreç & Eski Parça Gösterimi',
    description:
      'İşlem aşamaları WhatsApp’tan fotoğraflı paylaşılır; araçtan çıkan eski parçalar teslimatta tarafınıza gösterilir.',
  },
  {
    icon: Cpu,
    title: 'Ücretsiz ODIS Arıza Tespiti',
    description:
      'Tahmine dayalı parça değişimi yapılmaz. ODIS diyagnostik taraması ve temel fiziki tespit ücretsizdir.',
  },
  {
    icon: ShieldCheck,
    title: 'Faturalı & Garantili Yedek Parça',
    description:
      'Audi / VAG onaylı motor yağları ile orijinal (OE) ve ilk montaj kalitesinde OEM yedek parçalar kullanılır.',
  },
]

// Gerçek Google Haritalar ve atölye fotoğraflarımız (açık plakalar Mustafa GÖKER S plakalığıyla kapatılmıştır)
const REAL_GALLERY_ITEMS = [
  {
    src: '/images/gallery/gmaps-tabela.jpg',
    title: 'Mustafa Göker Audi & VAG Servisi — İkitelli OSB',
    tag: 'Dış Cephe',
  },
  {
    src: '/images/showcase/real-workshop-light.jpg',
    title: 'Audi A3 & Audi A4 Bakım ve Lift Alanımız',
    tag: 'Atölye',
  },
  {
    src: '/images/gallery/gmaps-passat-oil.jpg',
    title: 'VW Passat B8 Periyodik Yağ & Alt Takım Bakımı',
    tag: 'Periyodik Bakım',
  },
  {
    src: '/images/gallery/gmaps-seat-lift.jpg',
    title: 'SEAT Leon Motor & Mekanik Kontrolü',
    tag: 'Mekanik',
  },
  {
    src: '/images/gallery/gmaps-vw-bay.jpg',
    title: 'Volkswagen Servis & ODIS Arıza Tespiti',
    tag: 'VAG Grubu',
  },
  {
    src: '/images/gallery/gmaps-jetta-tdi.jpg',
    title: 'VW Jetta TDI Motor Bakım & Kontrolü',
    tag: 'TDI Servis',
  },
] as const

export function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [zoomItem, setZoomItem] = useState<{ src: string; title: string } | null>(null)

  const fleetWaHref = buildWhatsAppUrl(
    'Merhaba Mustafa Göker Özel Servis, şirket araçlarımız / kurumsal filo bakımı hakkında görüşmek istiyorum.'
  )

  return (
    <div className="bg-[#FFFFFF] text-[#0A0A0A]">
      <PageHeader
        eyebrow="Referanslar & Yorumlar"
        breadcrumbLabel="Referanslar & Yorumlar"
        title="Kurumsal Profil, Referanslar ve Gerçek Google Yorumları"
        description="İkitelli OSB Bağcılar Güngören Sanayi Sitesi’nde Audi, Porsche, Volkswagen, Škoda, SEAT ve Cupra araçlar için şeffaf, kayıtlı ve faturalı servis hizmeti."
      />

      {/* Biz Kimiz? — Yetkili Servis Tecrübesi & Teknik Ekip */}
      <AboutWhoWeAreSection surface="white" />

      {/* Real Google Maps Reviews — Top Trust Priority */}
      <section className="border-b border-[#E4E6EB] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
                <span className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </span>
                <span>
                  5 üzerinden {SITE_CONFIG.googleRating} yıldız · Güncel Google Maps Değerlendirmeleri
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-normal text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
                Müşterilerimizin Gerçek Google Haritalar Yorumları
              </h2>
            </div>

            <a
              href={SITE_CONFIG.mapsProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="audi-btn-secondary !min-h-[40px] !px-4 !py-2 text-xs"
            >
              <span>Google Haritalar’da Tümünü Gör</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {GOOGLE_REVIEWS.map((review) => (
              <article
                key={review.name}
                className="audi-card flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[#0A0A0A]/50">{review.date}</span>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#0A0A0A]/80">“{review.quote}”</p>
                </div>

                <div className="mt-5 border-t border-[#E4E6EB] pt-3.5">
                  <div className="text-sm font-medium text-[#0A0A0A]">{review.name}</div>
                  <div className="mt-0.5 text-xs text-[#0A0A0A]/55">{review.serviceTag}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Real Google Maps & Workshop Photo Gallery */}
      <section className="border-b border-[#E4E6EB] bg-[#F6F7F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-normal text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
                Atölyemizden Gerçek Kareler
              </h2>
              <p className="mt-2 text-sm text-[#0A0A0A]/70">
                İkitelli OSB 8. Blok No: 32’deki servisimizden ve Google Haritalar galerimizden gerçek fotoğraflar.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {REAL_GALLERY_ITEMS.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setZoomItem({ src: item.src, title: item.title })}
                className="audi-card group flex cursor-pointer flex-col overflow-hidden text-left transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#FFFFFF]">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFFFF]/85 text-[#0A0A0A] opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="text-[11px] font-medium text-[#BB0A30]">{item.tag}</div>
                  <div className="mt-1 text-xs font-normal leading-snug text-[#0A0A0A]">
                    {item.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate References & Fleet Section */}
      <section className="border-b border-[#E4E6EB] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#BB0A30]">
                <Building2 className="h-4 w-4" />
                <span>Kurumsal Referanslar &amp; Filo Hizmetleri</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-normal text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
                Şirket Araçları ve Kurumsal Filolar İçin Güvenilir Çözüm Ortağı
              </h2>
            </div>

            <a
              href={fleetWaHref}
              target="_blank"
              rel="noreferrer"
              className="audi-btn-primary w-fit"
            >
              <span>Kurumsal Filo Teklifi Al</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORPORATE_REFERENCES.map((ref) => (
              <div key={ref.title} className="audi-card p-6">
                <div className="text-xs font-medium text-[#BB0A30]">{ref.sector}</div>
                <h3 className="mt-2 font-display text-base font-normal text-[#0A0A0A]">
                  {ref.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]/70">{ref.scope}</p>
              </div>
            ))}
          </div>

          <CorporateReferencesStrip />
        </div>
      </section>

      {/* About Story, Pillars & FAQ */}
      <section className="border-b border-[#E4E6EB] bg-[#F6F7F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Story & Pillars */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-normal text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
                Yılların VAG Saha Tecrübesi, Tek Çatı Altında
              </h2>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#0A0A0A]/70 sm:text-base">
                <p>
                  <strong className="font-medium text-[#0A0A0A]">
                    Mustafa Göker Özel Audi &amp; VAG Servisi
                  </strong>
                  , Audi, Porsche, Volkswagen, Škoda, SEAT ve Cupra grubunun mekanik, S-Tronic/DSG
                  şanzıman ve elektronik mimarisi üzerine uzmanlaşmış ekibimizle İkitelli OSB’de hizmet
                  vermektedir.
                </p>
                <p>
                  Yetkili servis prosedürlerini, fabrika tork değerlerini ve ODIS diyagnostik
                  disiplinini ulaşılabilir ve şeffaf bir servis kültürüyle sunuyoruz. Onayınız olmadan
                  hiçbir işlem yapılmaz.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon
                  return (
                    <div key={pillar.title} className="audi-card p-5">
                      <Icon className="h-5 w-5 text-[#0A0A0A]" strokeWidth={1.6} />
                      <h3 className="mt-3.5 font-display text-base font-normal text-[#0A0A0A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0A0A0A]/70">
                        {pillar.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* FAQ */}
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-normal text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
                Sıkça Sorulan Sorular
              </h2>

              <div className="mt-6 divide-y divide-[#E4E6EB] overflow-hidden rounded-[20px] bg-[#FFFFFF] shadow-[inset_0_0_0_1px_#E4E6EB]">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F6F7F9]"
                      >
                        <span className="text-sm font-medium text-[#0A0A0A]">{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#0A0A0A]/55 transition-transform ${
                            isOpen ? 'rotate-180 text-[#0A0A0A]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#E4E6EB] bg-[#F6F7F9]/60 px-5 py-4 text-sm leading-relaxed text-[#0A0A0A]/70">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OEM Brands & Social Media Band */}
      <OemBrandsStrip compact />
      <SocialMediaBand />

      {/* Lightbox */}
      {zoomItem && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#FFFFFF]/85 p-4 backdrop-blur-md"
          onClick={() => setZoomItem(null)}
        >
          <button
            type="button"
            onClick={() => setZoomItem(null)}
            className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] transition-colors hover:bg-[#F6F7F9]"
            aria-label="Görseli kapat"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={zoomItem.src}
            alt={zoomItem.title}
            className="max-h-[90vh] w-auto rounded-[20px] object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  )
}
