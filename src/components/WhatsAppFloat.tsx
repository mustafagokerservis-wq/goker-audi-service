import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, MessageCircle, X } from 'lucide-react'
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site'

const QUICK_PROMPTS = [
  {
    label: 'Ücretsiz ODIS Arıza Tespiti',
    text: 'Merhaba Mustafa Göker Özel Servis, ücretsiz ODIS arıza tespiti için bilgi almak istiyorum.',
  },
  {
    label: 'Periyodik Bakım Teklifi Al',
    text: 'Merhaba, aracım için periyodik bakım fiyat bilgisi alabilir miyim?',
  },
  {
    label: 'S-Tronic / DSG Şanzıman Danışma',
    text: 'Merhaba, S-Tronic / DSG şanzıman bakımı veya kontrolü hakkında bilgi almak istiyorum.',
  },
]

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  if (pathname === '/randevu') {
    return null
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 hidden flex-col items-end gap-3 md:flex">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="audi-card w-80 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-[#E4E6EB] bg-[#F6F7F9]/90 px-5 py-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#0A0A0A]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Servis Danışma Hattı</span>
                </div>
                <div className="mt-0.5 text-[11px] text-[#0A0A0A]/60">
                  {SITE_CONFIG.brandFullName}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-full p-1.5 text-[#0A0A0A]/60 transition-colors hover:bg-[#F6F7F9] hover:text-[#0A0A0A]"
                aria-label="WhatsApp penceresini kapat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5">
              <p className="text-xs leading-relaxed text-[#0A0A0A]/70">
                Ruhsat fotoğrafı veya şasi numaranızı iletin; parça ve işçilik bilgisini hızlıca paylaşalım.
              </p>
              <div className="mt-4 space-y-2">
                {QUICK_PROMPTS.map((item) => (
                  <a
                    key={item.label}
                    href={buildWhatsAppUrl(item.text)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-normal text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] transition-colors hover:bg-[#F6F7F9]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0A0A0A]/50 transition-colors group-hover:text-[#0A0A0A]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex cursor-pointer items-center gap-2.5 rounded-full bg-[#FFFFFF]/95 px-5 py-3 text-xs font-normal text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB,0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors hover:bg-[#F6F7F9]"
        aria-label="WhatsApp danışma"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <MessageCircle className="h-4 w-4 text-emerald-600" />
        <span>WhatsApp Danışma</span>
      </button>
    </div>
  )
}
