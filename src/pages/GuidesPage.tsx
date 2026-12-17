import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  Maximize2,
  MessageCircle,
  Search,
  X,
} from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import {
  GUIDE_CATEGORIES,
  TECH_GUIDES,
  type GuideCategory,
  type TechGuideItem,
} from '../data/guides'
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site'

export function GuidesPage() {
  const [category, setCategory] = useState<GuideCategory>('all')
  const [query, setQuery] = useState('')
  const [activeGuide, setActiveGuide] = useState<TechGuideItem | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return TECH_GUIDES.filter((item) => {
      const catOk = category === 'all' || item.category === category
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.brandTag.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [category, query])

  const activeIndex = activeGuide ? filtered.findIndex((g) => g.id === activeGuide.id) : -1

  useEffect(() => {
    if (!activeGuide) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveGuide(null)
      if (e.key === 'ArrowRight' && filtered.length > 1) {
        setActiveGuide(filtered[(activeIndex + 1) % filtered.length])
      }
      if (e.key === 'ArrowLeft' && filtered.length > 1) {
        setActiveGuide(filtered[(activeIndex - 1 + filtered.length) % filtered.length])
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeGuide, activeIndex, filtered])

  const goPrev = () => {
    if (filtered.length < 2) return
    setActiveGuide(filtered[(activeIndex - 1 + filtered.length) % filtered.length])
  }

  const goNext = () => {
    if (filtered.length < 2) return
    setActiveGuide(filtered[(activeIndex + 1) % filtered.length])
  }

  return (
    <div className="bg-[#FFFFFF] text-[#0A0A0A]">
      <PageHeader
        eyebrow="Bilgi Merkezi"
        breadcrumbLabel="Teknik Rehber"
        title="Teknik Bilgi & VAG Rehberi"
        description="Servis tecrübemizle hazırladığımız Audi, Porsche, VW, Škoda ve SEAT şanzıman, motor ve periyodik bakım rehberlerini inceleyin."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          {/* Audi-Style Underlined Category Tabs + Search */}
          <div className="flex flex-col justify-between gap-5 border-b border-[#E4E6EB] pb-4 lg:flex-row lg:items-end">
            <div className="flex gap-2 overflow-x-auto">
              {GUIDE_CATEGORIES.map((cat) => {
                const active = category === cat.id
                const count =
                  cat.id === 'all'
                    ? TECH_GUIDES.length
                    : TECH_GUIDES.filter((g) => g.category === cat.id).length
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`relative shrink-0 cursor-pointer px-4 pb-3 pt-1 text-sm transition-colors ${
                      active
                        ? 'font-medium text-[#0A0A0A]'
                        : 'font-normal text-[#0A0A0A]/60 hover:text-[#0A0A0A]'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="ml-1.5 font-mono text-[11px] text-[#0A0A0A]/45">({count})</span>
                    {active && (
                      <motion.span
                        layoutId="guide-category-tab"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#0A0A0A]"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0A0A0A]/45" />
              <input
                id="guide-search"
                name="guideSearch"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rehber ara (DSG, TDI, Porsche...)"
                aria-label="Teknik rehber ara"
                className="w-full rounded-full bg-[#FFFFFF] py-2.5 pl-11 pr-4 text-sm text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] placeholder:text-[#0A0A0A]/45 focus:shadow-[inset_0_0_0_1px_#0A0A0A] focus:outline-none"
              />
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="audi-surface mt-12 p-12 text-center">
              <p className="text-sm text-[#0A0A0A]/70">Aradığınız kritere uygun teknik rehber bulunamadı.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all')
                  setQuery('')
                }}
                className="audi-btn-primary mt-4 cursor-pointer !min-h-[40px] !px-5 !py-2 text-xs"
              >
                Tüm Rehberleri Göster
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {filtered.map((guide) => (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="audi-card group flex cursor-pointer flex-col overflow-hidden text-left transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[9/15] w-full overflow-hidden bg-[#F6F7F9]">
                    <img
                      src={guide.image}
                      alt={guide.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]/85 text-[#0A0A0A] opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#BB0A30]">
                        {guide.brandTag}
                      </div>
                      <h2 className="mt-1.5 font-display text-sm font-normal leading-snug text-[#0A0A0A]">
                        {guide.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#0A0A0A]/65">
                        {guide.subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Instagram Corporate Strip */}
          <div className="audi-card mt-16 flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <div className="font-display text-xl font-normal text-[#0A0A0A]">
                Güncel Atölye Paylaşımları
              </div>
              <p className="mt-1.5 text-sm text-[#0A0A0A]/70">
                Günlük servis işlemleri ve yeni teknik bilgilendirmeler için Instagram hesabımızı takip edebilirsiniz.
              </p>
            </div>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="audi-btn-primary shrink-0"
            >
              <Instagram className="h-4 w-4" />
              <span>{SITE_CONFIG.instagramHandle}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Clean Lightbox Modal */}
      {activeGuide && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#FFFFFF]/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeGuide.title}
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="audi-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden shadow-2xl md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveGuide(null)}
              className="absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] transition-colors hover:bg-[#F6F7F9]"
              aria-label="Kapat"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="relative flex flex-1 items-center justify-center bg-[#F6F7F9] p-4 sm:p-6">
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] transition-colors hover:bg-[#F6F7F9]"
                    aria-label="Önceki rehber"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] transition-colors hover:bg-[#F6F7F9]"
                    aria-label="Sonraki rehber"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              <img
                src={activeGuide.image}
                alt={activeGuide.title}
                className="max-h-[58vh] w-auto rounded-xl object-contain shadow-lg md:max-h-[82vh]"
              />
            </div>

            <div className="flex w-full flex-col justify-between border-t border-[#E4E6EB] bg-[#FFFFFF] p-6 md:w-80 md:border-l md:border-t-0 md:p-7">
              <div>
                <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#BB0A30]">
                  {activeGuide.categoryLabel} · {activeGuide.brandTag}
                </div>
                <h3 className="mt-3 font-display text-xl font-normal text-[#0A0A0A]">
                  {activeGuide.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0A0A0A]/70">
                  {activeGuide.subtitle}
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <Link
                  to="/randevu"
                  onClick={() => setActiveGuide(null)}
                  className="audi-btn-primary w-full"
                >
                  Online Randevu Al
                </Link>
                <a
                  href={buildWhatsAppUrl(activeGuide.whatsappPrompt)}
                  target="_blank"
                  rel="noreferrer"
                  className="audi-btn-secondary w-full"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>Bu Konuda WhatsApp’tan Sor</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
