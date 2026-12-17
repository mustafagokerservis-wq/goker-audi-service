import { Link } from 'react-router-dom'
import { Calendar, MessageCircle, Phone } from 'lucide-react'
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site'

export function MobileActionBar() {
  const waHref = buildWhatsAppUrl(
    'Merhaba Mustafa Göker Özel Servis, aracım için bilgi ve randevu almak istiyorum.'
  )

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E4E6EB] bg-[#FFFFFF]/95 px-3 py-2.5 backdrop-blur-md shadow-[0_-8px_28px_rgba(0,0,0,0.12)] md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex items-center justify-center gap-1.5 rounded-full bg-[#15803D] py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#166534]"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Hemen Ara</span>
        </a>

        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full bg-[#FFFFFF] py-2.5 text-xs font-medium text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB]"
        >
          <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
          <span>WhatsApp</span>
        </a>

        <Link
          to="/randevu"
          className="flex items-center justify-center gap-1.5 rounded-full bg-[#BB0A30] py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#940826]"
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>Randevu</span>
        </Link>
      </div>
    </div>
  )
}
