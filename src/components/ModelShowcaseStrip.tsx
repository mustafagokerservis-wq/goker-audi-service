import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { AUDI_SERIES } from '../data/services'

interface ShowcaseTab {
  id: string
  tabLabel: string
  title: string
  summary: string
  models: string[]
  focusPoints: string[]
  defaultModel: string
  defaultBrand: string
}

const SHOWCASE_TABS: ShowcaseTab[] = [
  ...AUDI_SERIES.map((series) => ({
    id: series.id,
    tabLabel: series.name,
    title: `Audi ${series.name}`,
    summary: series.summary,
    models: series.models,
    focusPoints: series.focusPoints,
    defaultModel: series.defaultModel,
    defaultBrand: 'Audi',
  })),
  {
    id: 'vag-grubu',
    tabLabel: 'Porsche · VW · Škoda · SEAT · Cupra',
    title: 'VAG Grubu Tüm Markalar',
    summary:
      'Aynı platform, motor ve şanzıman mimarisini paylaşan Porsche, Volkswagen, Škoda, SEAT ve Cupra modellerinde yetkili servis disiplini ve ODIS uzmanlığı.',
    models: [
      'Porsche Macan / Cayenne',
      'VW Passat / Golf / Tiguan',
      'Škoda Superb / Octavia / Kodiaq',
      'SEAT Leon / Ateca',
      'Cupra Formentor / Leon',
    ],
    focusPoints: [
      'DQ200, DQ250, DQ381 DSG ve Porsche PDK şanzıman bakım & onarımı',
      '1.0 / 1.5 / 2.0 TSI–eTSI ve 1.6 / 2.0 TDI periyodik bakım & triger seti',
      'ODIS fabrika yazılımı ile tüm modüllerde ücretsiz arıza tespiti',
      'Orijinal (OE) ve ilk montaj kalitesinde OEM faturalı parça kullanımı',
    ],
    defaultModel: 'VW Passat',
    defaultBrand: 'Volkswagen',
  },
]

export function ModelShowcaseStrip() {
  const navigate = useNavigate()
  const [activeId, setActiveId] = useState(SHOWCASE_TABS[0].id)
  const activeTab = SHOWCASE_TABS.find((t) => t.id === activeId) ?? SHOWCASE_TABS[0]

  const handleModelClick = (modelLabel: string) => {
    if (activeTab.defaultBrand === 'Audi') {
      const targetModel = modelLabel.startsWith('Audi') ? modelLabel : `Audi ${modelLabel}`
      navigate(`/randevu?marka=Audi&model=${encodeURIComponent(targetModel)}`)
      return
    }
    navigate(`/randevu?marka=${encodeURIComponent(activeTab.defaultBrand)}`)
  }

  return (
    <section className="border-b border-[#E4E6EB] bg-[#FFFFFF] py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-normal text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
            Model &amp; Seri Uzmanlığı
          </h2>
          <p className="mt-2 text-sm text-[#0A0A0A]/70 sm:text-base">
            Servisimizde aktif olarak bakım ve onarımını yaptığımız Audi serileri ve VAG grubu modellerini
            inceleyin; modelinize tıklayarak doğrudan randevu oluşturun.
          </p>
        </div>

        {/* Horizontal Underlined Tab Bar */}
        <div
          className="mt-8 flex gap-2 overflow-x-auto border-b border-[#E4E6EB] pb-px"
          role="tablist"
          aria-label="Araç serileri"
        >
          {SHOWCASE_TABS.map((tab) => {
            const isActive = tab.id === activeId
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`relative shrink-0 cursor-pointer px-4 pb-3.5 pt-2 text-sm transition-colors sm:px-5 ${
                  isActive
                    ? 'font-medium text-[#0A0A0A]'
                    : 'font-normal text-[#0A0A0A]/60 hover:text-[#0A0A0A]'
                }`}
              >
                {tab.tabLabel}
                {isActive && (
                  <motion.span
                    layoutId="audi-model-tab-underline"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0A0A0A]"
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Selected Series Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
            className="audi-card mt-7 grid gap-8 p-6 sm:p-9 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h3 className="font-display text-2xl font-normal text-[#0A0A0A]">
                  {activeTab.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0A0A0A]/70">
                  {activeTab.summary}
                </p>

                <div className="mt-5">
                  <div className="text-xs text-[#0A0A0A]/55">
                    Desteklenen Modeller (Randevu için tıklayın)
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeTab.models.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => handleModelClick(m)}
                        className="cursor-pointer rounded-full bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-normal text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] transition-colors hover:bg-zinc-100"
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/randevu?marka=${encodeURIComponent(activeTab.defaultBrand)}&model=${encodeURIComponent(activeTab.defaultModel)}`
                    )
                  }
                  className="audi-btn-primary cursor-pointer"
                >
                  <span>{activeTab.tabLabel} İçin Randevu Al</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="audi-surface p-6 sm:p-7 lg:col-span-7">
              <div className="border-b border-[#E4E6EB] pb-3.5 text-sm font-medium text-[#0A0A0A]">
                Öne Çıkan Bakım &amp; Kontrol Konuları
              </div>

              <ul className="mt-4 divide-y divide-[#E4E6EB]">
                {activeTab.focusPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-[#0A0A0A]/80 first:pt-1 last:pb-0"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#BB0A30]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
