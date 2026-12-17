import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronRight, Phone, Star } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'

type HeroPhotoKey = 'workshop' | 'storefront'

const HERO_PHOTOS: {
  id: HeroPhotoKey
  label: string
  src: string
  alt: string
  objectPosition: string
}[] = [
  {
    id: 'workshop',
    label: 'Atölyemiz',
    src: '/images/showcase/real-workshop-light.jpg',
    alt: 'Mustafa Göker Özel Servis atölye içi lift ve Audi araçlar',
    objectPosition: 'object-[72%_58%]',
  },
  {
    id: 'storefront',
    label: 'Servisimiz',
    src: '/images/gallery/gmaps-tabela.jpg',
    alt: 'Mustafa Göker Audi ve VAG Servisi İkitelli OSB dış tabela',
    objectPosition: 'object-[62%_42%]',
  },
]

export function Hero() {
  const [photoIndex, setPhotoIndex] = useState(0)
  const [videoAvailable, setVideoAvailable] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/videos/hero-servis.mp4', { method: 'HEAD' })
      .then((res) => {
        const ct = res.headers.get('content-type') ?? ''
        if (active && res.ok && ct.startsWith('video/')) {
          setVideoAvailable(true)
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (videoAvailable) return
    const timer = window.setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % HERO_PHOTOS.length)
    }, 3500)
    return () => window.clearInterval(timer)
  }, [videoAvailable])

  const activePhoto = HERO_PHOTOS[photoIndex]

  return (
    <section className="bg-white pt-[72px] text-[#0A0A0A] lg:pt-[108px]">
      {/* Seamless Full-Bleed Real-Workshop Stage (YusufGenel01 muted background loop) */}
      <div className="relative overflow-hidden border-b border-[#E4E6EB] bg-white">
        <div className="relative mx-auto max-w-[1920px]">
          {/* Desktop Stage */}
          <div className="relative hidden h-[545px] overflow-hidden bg-white lg:block xl:h-[600px]">
            {videoAvailable ? (
              /* Place 9:16 vertical workshop video on right half (~1:1 aspect) so subject & lifted Audi frame cleanly */
              <div className="absolute inset-y-0 right-0 w-[56%] overflow-hidden bg-[#181B20]">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/videos/hero-servis-poster.jpg"
                  onError={() => setVideoAvailable(false)}
                  className="h-full w-full object-cover object-[center_28%]"
                >
                  <source src="/videos/hero-servis.mp4" type="video/mp4" />
                </video>
              </div>
            ) : (
              <AnimatePresence mode="sync">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute inset-0 h-full w-full object-cover ${activePhoto.objectPosition}`}
                />
              </AnimatePresence>
            )}

            {/* Seamless Left-to-Right Daylight Scrim */}
            <div
              className={`pointer-events-none absolute inset-0 ${
                videoAvailable
                  ? 'bg-gradient-to-r from-white via-white via-45% to-transparent'
                  : 'bg-gradient-to-r from-white/96 via-white/84 via-42% to-transparent'
              }`}
            />

            {/* Minimal Toggle Pills (only shown when photo fallback is active) */}
            {!videoAvailable && (
              <div className="absolute right-6 top-5 z-20 flex items-center gap-1.5 rounded-full bg-white/90 p-1 text-[11px] font-medium text-[#0A0A0A] shadow-[0_4px_16px_rgba(0,0,0,0.12)] backdrop-blur-md">
                {HERO_PHOTOS.map((item, idx) => {
                  const isActive = idx === photoIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPhotoIndex(idx)}
                      className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                        isActive
                          ? 'bg-[#0A0A0A] text-white'
                          : 'text-[#4A4A4F] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Mobile Stage (Silent video loop or 2-photo fallback) */}
          <div className="relative aspect-[4/5] max-h-[420px] w-full overflow-hidden bg-[#181B20] lg:hidden">
            {videoAvailable ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                poster="/videos/hero-servis-poster.jpg"
                onError={() => setVideoAvailable(false)}
                className="h-full w-full object-cover object-[center_25%]"
              >
                <source src="/videos/hero-servis.mp4" type="video/mp4" />
              </video>
            ) : (
              <AnimatePresence mode="sync">
                <motion.img
                  key={`m-${activePhoto.id}`}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65 }}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </AnimatePresence>
            )}
          </div>

          {/* Integrated Foreground Content */}
          <div className="bg-white px-4 py-9 sm:px-6 lg:absolute lg:inset-0 lg:flex lg:items-center lg:bg-transparent lg:py-0">
            <div className="mx-auto w-full max-w-[1440px]">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl"
              >
                <div className="flex flex-col items-start gap-2">
                  <img
                    src="/images/goker-logo-light.jpg"
                    alt={SITE_CONFIG.brandFullName}
                    className="h-24 w-auto object-contain mix-blend-multiply sm:h-28 lg:h-32"
                  />
                  <a
                    href={SITE_CONFIG.mapsProfileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-medium text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] transition-colors hover:shadow-[inset_0_0_0_1px_#0A0A0A]"
                  >
                    <span className="flex items-center gap-0.5 text-amber-500">
                      <Star className="h-3.5 w-3.5 fill-current" />
                    </span>
                    <span className="font-semibold">5 üzerinden {SITE_CONFIG.googleRating} yıldız</span>
                    <span className="text-[#4A4A4F]">· Güncel Google Maps değerlendirmeleri</span>
                  </a>
                </div>

                <h1 className="mt-2.5 font-display text-3xl font-medium leading-[1.14] text-[#0A0A0A] sm:text-4xl lg:text-[40px] xl:text-[44px]">
                  Audi &amp; VAG Grubu İçin Kurumsal Özel Servis
                </h1>

                <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-[#4A4A4F] sm:text-base">
                  İkitelli OSB’de Audi, Porsche, Volkswagen, Škoda, SEAT ve Cupra araçlarınız için
                  üretici standartlarında bakım, S-Tronic / DSG şanzıman uzmanlığı ve{' '}
                  <strong className="font-semibold text-[#0A0A0A]">ücretsiz ODIS arıza tespiti</strong>.
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link to="/randevu" className="audi-btn-primary">
                    <span>Online Randevu Al</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <a href={SITE_CONFIG.phoneHref} className="audi-btn-call">
                    <Phone className="h-4 w-4" />
                    <span>Hemen Ara</span>
                  </a>
                </div>

                <div className="mt-3.5">
                  <Link
                    to="/randevu?hizmet=odis-diyagnostik"
                    className="audi-text-cta text-sm"
                  >
                    <span>Ücretsiz ODIS Arıza Tespiti</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp 4-Column Daylight Trust Bar */}
      <div className="border-b border-[#E4E6EB] bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-[#E4E6EB] lg:grid-cols-4 lg:divide-y-0">
          {SITE_CONFIG.stats.map((item) => (
            <div key={item.label} className="px-5 py-6 sm:px-8 sm:py-7">
              <div className="font-display text-lg font-medium text-[#0A0A0A] sm:text-xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs text-[#4A4A4F] sm:text-sm">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
