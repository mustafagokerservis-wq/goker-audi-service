import { ExternalLink } from 'lucide-react'
import { CORPORATE_REFERENCE_LOGOS } from '../data/references'

interface CorporateReferencesStripProps {
  compact?: boolean
}

export function CorporateReferencesStrip({ compact = false }: CorporateReferencesStripProps) {
  return (
    <div className={compact ? 'mt-7' : 'mt-10'}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4A4A4F]">
          Bizi Tercih Eden Kurumsal Referanslarımız
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {CORPORATE_REFERENCE_LOGOS.map((item) => {
          const content = (
            <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(10,10,10,0.04),inset_0_0_0_1px_#E4E6EB] transition-transform duration-200 hover:-translate-y-0.5">
              <div
                className="flex h-32 items-center justify-center px-3 py-2.5 sm:h-36"
                style={{ backgroundColor: item.bgColor }}
              >
                <img
                  src={item.logoSrc}
                  alt={item.name}
                  loading="lazy"
                  className="max-h-[100px] w-auto max-w-[92%] object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-[116px]"
                />
              </div>
              <div className="flex flex-1 items-center justify-between gap-2 border-t border-[#E4E6EB] bg-white px-3.5 py-2.5">
                <div className="min-w-0">
                  <div className="truncate text-xs font-medium text-[#0A0A0A]">{item.name}</div>
                  <div className="truncate text-[10px] text-[#6B7280]">{item.sector}</div>
                </div>
                {item.url && (
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#6B7280] transition-colors group-hover:text-[#0A0A0A]" />
                )}
              </div>
            </div>
          )

          return item.url ? (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="block focus:outline-none"
            >
              {content}
            </a>
          ) : (
            <div key={item.id}>{content}</div>
          )
        })}
      </div>
    </div>
  )
}
