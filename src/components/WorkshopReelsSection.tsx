import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  MessageCircle,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { WORKSHOP_REELS, type WorkshopReel } from '../data/reels'
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site'

export function WorkshopReelsSection() {
  const [availableVideos, setAvailableVideos] = useState<Record<string, boolean>>({})
  const [activeReel, setActiveReel] = useState<WorkshopReel | null>(null)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    let mounted = true
    Promise.all(
      WORKSHOP_REELS.map(async (reel) => {
        try {
          const res = await fetch(reel.videoSrc, { method: 'HEAD' })
          const ct = res.headers.get('content-type') ?? ''
          return [reel.id, res.ok && ct.startsWith('video/')] as const
        } catch {
          return [reel.id, false] as const
        }
      })
    ).then((entries) => {
      if (mounted) {
        setAvailableVideos(Object.fromEntries(entries))
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  const activeIndex = activeReel ? WORKSHOP_REELS.findIndex((r) => r.id === activeReel.id) : -1

  useEffect(() => {
    if (!activeReel) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReel(null)
      if (e.key === 'ArrowRight') {
        setActiveReel(WORKSHOP_REELS[(activeIndex + 1) % WORKSHOP_REELS.length])
      }
      if (e.key === 'ArrowLeft') {
        setActiveReel(
          WORKSHOP_REELS[(activeIndex - 1 + WORKSHOP_REELS.length) % WORKSHOP_REELS.length]
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeReel, activeIndex])

  return (
    <section className="border-b border-[#E4E6EB] bg-[#F6F7F9] py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
              Atölyeden Kısa Videolar
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4A4A4F] sm:text-base">
              Gerçek bakım, ODIS arıza tespiti ve S-Tronic/DSG şanzıman işlemlerimizden dikey
              atölye kesitleri.
            </p>
          </div>

          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="audi-text-cta shrink-0 text-sm"
          >
            <Instagram className="h-4 w-4 text-[#BB0A30]" />
            <span>{SITE_CONFIG.instagramHandle} Reels</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Horizontal Snap Carousel / Desktop 3-Col 9:16 Grid */}
        <div className="mx-auto mt-7 flex max-w-5xl snap-x snap-mandatory gap-5 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
          {WORKSHOP_REELS.map((reel) => {
            const hasVideo = Boolean(availableVideos[reel.id])
            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveReel(reel)}
                className="group relative aspect-[9/16] w-[72vw] shrink-0 snap-start cursor-pointer overflow-hidden rounded-[20px] bg-[#0A0A0A] text-left shadow-[0_8px_28px_rgba(10,10,10,0.08),inset_0_0_0_1px_#E4E6EB] sm:w-full"
              >
                {hasVideo ? (
                  <video
                    src={reel.videoSrc}
                    poster={reel.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <img
                    src={reel.poster}
                    alt={reel.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}

                {/* Gradient overlay for legibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/25" />

                {/* Top tag & duration */}
                <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#0A0A0A] backdrop-blur-xs">
                    {reel.tag}
                  </span>
                  <span className="rounded-full bg-black/60 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-xs">
                    {reel.duration}
                  </span>
                </div>

                {/* Center Play Badge */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#0A0A0A] shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>
                </div>

                {/* Bottom title */}
                <div className="absolute inset-x-4 bottom-4">
                  <div className="font-display text-sm font-medium leading-snug text-white sm:text-base">
                    {reel.title}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* 9:16 Vertical Reels Lightbox Modal */}
      {activeReel && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative flex w-full max-w-[400px] flex-col overflow-hidden rounded-[24px] bg-[#0A0A0A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="absolute inset-x-3.5 top-3.5 z-20 flex items-center justify-between">
              <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0A0A0A]">
                {activeReel.tag}
              </span>
              <div className="flex items-center gap-2">
                {availableVideos[activeReel.id] && (
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-black/85"
                    aria-label={muted ? 'Sesi aç' : 'Sesi kapat'}
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-black/85"
                  aria-label="Kapat"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* 9:16 Stage */}
            <div className="relative aspect-[9/16] max-h-[74vh] w-full bg-black">
              <button
                type="button"
                onClick={() =>
                  setActiveReel(
                    WORKSHOP_REELS[
                      (activeIndex - 1 + WORKSHOP_REELS.length) % WORKSHOP_REELS.length
                    ]
                  )
                }
                className="absolute left-2.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md hover:bg-black/80"
                aria-label="Önceki video"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveReel(WORKSHOP_REELS[(activeIndex + 1) % WORKSHOP_REELS.length])
                }
                className="absolute right-2.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md hover:bg-black/80"
                aria-label="Sonraki video"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {availableVideos[activeReel.id] ? (
                <video
                  key={activeReel.id}
                  src={activeReel.videoSrc}
                  poster={activeReel.poster}
                  controls
                  autoPlay
                  loop
                  playsInline
                  muted={muted}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="relative h-full w-full">
                  <img
                    src={activeReel.poster}
                    alt={activeReel.title}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-6 text-center text-white">
                    <Instagram className="h-9 w-9 text-white" />
                    <div className="mt-3 font-display text-base font-medium">
                      {activeReel.title}
                    </div>
                    <p className="mt-1.5 text-xs text-white/80">
                      Video dosyası henüz yüklenmedi; atölye videolarımızı Instagram Reels üzerinden
                      izleyebilirsiniz.
                    </p>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-zinc-200"
                    >
                      <span>Instagram’da İzle</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="grid grid-cols-2 gap-2.5 border-t border-white/10 bg-[#111317] p-3.5">
              <Link
                to="/randevu"
                onClick={() => setActiveReel(null)}
                className="audi-btn-primary !min-h-[42px] !px-3 !py-2 text-xs"
              >
                Online Randevu
              </Link>
              <a
                href={buildWhatsAppUrl(activeReel.whatsappPrompt)}
                target="_blank"
                rel="noreferrer"
                className="audi-btn-call !min-h-[42px] !px-3 !py-2 text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5 text-white" />
                <span>WhatsApp’tan Sor</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
