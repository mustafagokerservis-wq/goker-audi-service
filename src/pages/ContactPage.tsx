import {
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Star,
} from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { buildWhatsAppUrl, isServiceOpenNow, SITE_CONFIG } from '../config/site'

export function ContactPage() {
  const status = isServiceOpenNow()
  const waDirect = buildWhatsAppUrl(
    'Merhaba Mustafa Göker Özel Servis, konum ve servis randevusu hakkında bilgi alabilir miyim?'
  )

  return (
    <div className="bg-[#FFFFFF] text-[#0A0A0A]">
      <PageHeader
        eyebrow="İletişim & Konum"
        breadcrumbLabel="İletişim"
        title="İletişim, Sosyal Medya ve Yol Tarifi"
        description="Hafta içi 08:30–22:00, Cumartesi 08:30–20:00 hizmet veriyoruz (Pazar kapalı). İkitelli OSB Bağcılar Güngören Sanayi Sitesi’ndeki servisimize doğrudan ulaşabilirsiniz."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Contact Details & Social Channels */}
            <div className="space-y-3.5 lg:col-span-5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="audi-card flex items-center gap-4 p-5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB]">
                  <Phone className="h-4.5 w-4.5" strokeWidth={1.6} />
                </div>
                <div>
                  <div className="text-xs text-[#0A0A0A]/55">Telefon</div>
                  <div className="text-base font-medium text-[#0A0A0A]">
                    {SITE_CONFIG.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={waDirect}
                target="_blank"
                rel="noreferrer"
                className="audi-card flex items-center gap-4 p-5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-emerald-600 shadow-[inset_0_0_0_1px_#E4E6EB]">
                  <MessageCircle className="h-4.5 w-4.5" strokeWidth={1.6} />
                </div>
                <div>
                  <div className="text-xs text-[#0A0A0A]/55">WhatsApp Destek &amp; Fiyat Bilgisi</div>
                  <div className="text-sm font-medium text-[#0A0A0A]">
                    Ruhsat / Şasi No Gönderin
                  </div>
                </div>
              </a>

              <div className="audi-card flex items-start gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB]">
                  <MapPin className="h-4.5 w-4.5" strokeWidth={1.6} />
                </div>
                <div>
                  <div className="text-xs text-[#0A0A0A]/55">Adres</div>
                  <div className="mt-0.5 text-sm font-normal leading-relaxed text-[#0A0A0A]">
                    {SITE_CONFIG.addressLine}
                  </div>
                </div>
              </div>

              <a
                href={SITE_CONFIG.emailHref}
                className="audi-card flex items-center gap-4 p-5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB]">
                  <Mail className="h-4.5 w-4.5" strokeWidth={1.6} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-[#0A0A0A]/55">E-Posta</div>
                  <div className="text-sm font-normal text-[#0A0A0A]">{SITE_CONFIG.email}</div>
                </div>
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="audi-card flex items-center justify-between gap-4 p-5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-[#BB0A30] shadow-[inset_0_0_0_1px_#E4E6EB]">
                    <Instagram className="h-4.5 w-4.5" strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="text-xs text-[#0A0A0A]/55">Instagram · Günlük Atölye Paylaşımları</div>
                    <div className="text-sm font-medium text-[#0A0A0A]">
                      {SITE_CONFIG.instagramHandle}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#0A0A0A]/45" />
              </a>

              <a
                href={SITE_CONFIG.mapsProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="audi-card flex items-center justify-between gap-4 p-5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-amber-500 shadow-[inset_0_0_0_1px_#E4E6EB]">
                    <Star className="h-4.5 w-4.5 fill-current" />
                  </div>
                  <div>
                    <div className="text-xs text-[#0A0A0A]/55">Google İşletme Profili</div>
                    <div className="text-sm font-medium text-[#0A0A0A]">
                      5 üzerinden {SITE_CONFIG.googleRating} yıldız · Güncel Maps Değerlendirmeleri
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#0A0A0A]/45" />
              </a>
            </div>

            {/* Right Live Google Map & Hours */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="audi-card overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E6EB] bg-[#F6F7F9] px-5 py-3.5">
                  <span className="text-xs font-medium text-[#0A0A0A]">
                    MUSTAFA GÖKER VAG SERVİS · İkitelli OSB 8. Blok No: 32
                  </span>
                </div>

                <div className="relative h-80 w-full bg-[#F6F7F9] sm:h-96">
                  <iframe
                    title="Mustafa Göker VAG Servis Google Harita Konumu"
                    src={SITE_CONFIG.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>

                <div className="grid gap-3 border-t border-[#E4E6EB] p-4 sm:grid-cols-2">
                  <a
                    href={SITE_CONFIG.mapsDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="audi-btn-primary"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Direkt Kapıya Yol Tarifi Başlat</span>
                  </a>

                  <a
                    href={SITE_CONFIG.mapsProfileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="audi-btn-secondary"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Google Haritalar Profilimiz</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#0A0A0A]/55" />
                  </a>
                </div>
              </div>

              <div className="audi-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
                    <Clock className="h-4 w-4 text-[#0A0A0A]/55" />
                    Çalışma Saatlerimiz
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                      status.isOpen
                        ? 'bg-emerald-500/15 text-emerald-600 shadow-[inset_0_0_0_1px_rgba(16,185,129,0.35)]'
                        : 'bg-[#FFFFFF] text-[#0A0A0A]/70 shadow-[inset_0_0_0_1px_#E4E6EB]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        status.isOpen ? 'bg-emerald-400' : 'bg-zinc-500'
                      }`}
                    />
                    {status.label}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {SITE_CONFIG.workingHours.map((row) => (
                    <div
                      key={row.day}
                      className="audi-surface flex flex-col justify-between gap-1 px-4 py-3.5"
                    >
                      <span className="text-xs text-[#0A0A0A]/55">{row.day}</span>
                      <span
                        className={`text-xs font-medium ${
                          row.open ? 'text-[#0A0A0A]' : 'text-[#BB0A30]'
                        }`}
                      >
                        {row.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
