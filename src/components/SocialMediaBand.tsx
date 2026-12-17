import { ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react'
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site'

export function SocialMediaBand() {
  const quoteWaHref = buildWhatsAppUrl(
    'Merhaba Mustafa Göker Özel Servis, aracımın ruhsat/şasi bilgisi ile bakım ve parça fiyatı öğrenmek istiyorum.'
  )

  return (
    <section className="border-b border-[#E4E6EB] bg-[#F6F7F9] py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Quick Chassis / Registration Quote Box */}
          <div className="audi-card flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
            <div>
              <h2 className="font-display text-2xl font-normal text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
                Ruhsat veya Şasi No Gönderin, Net Fiyat Alın
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#0A0A0A]/70 sm:text-base">
                Aracınızın şasi numarasını veya ruhsat fotoğrafını WhatsApp’tan iletin; doğru orijinal/OEM
                parça kodlarını kontrol edip bakım ve işçilik teklifini hızlıca paylaşalım.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={quoteWaHref}
                target="_blank"
                rel="noreferrer"
                className="audi-btn-primary"
              >
                <MessageCircle className="h-4 w-4 text-white" />
                <span>WhatsApp’tan Ruhsat Gönder</span>
              </a>
              <a href={SITE_CONFIG.phoneHref} className="audi-btn-call">
                <Phone className="h-4 w-4" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Social Media & Google Maps Channels */}
          <div className="audi-card flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-normal text-[#0A0A0A]">
                Sosyal Medya &amp; Güncel Atölye Paylaşımları
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]/70">
                Günlük bakım, S-Tronic/DSG onarımları ve teknik bilgilendirme içeriklerimizi sosyal medya
                kanallarımızdan takip edebilirsiniz.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl bg-[#FFFFFF] px-4 py-3.5 shadow-[inset_0_0_0_1px_#E4E6EB] transition-colors hover:bg-[#F6F7F9]"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="h-5 w-5 text-[#BB0A30]" />
                  <div>
                    <div className="text-sm font-medium text-[#0A0A0A]">Instagram</div>
                    <div className="text-xs text-[#0A0A0A]/55">{SITE_CONFIG.instagramHandle}</div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#0A0A0A]/45" />
              </a>

              <a
                href={SITE_CONFIG.mapsProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl bg-[#FFFFFF] px-4 py-3.5 shadow-[inset_0_0_0_1px_#E4E6EB] transition-colors hover:bg-[#F6F7F9]"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-[#0A0A0A]" />
                  <div>
                    <div className="text-sm font-medium text-[#0A0A0A]">Google Haritalar</div>
                    <div className="text-xs text-[#0A0A0A]/55">
                      5 üzerinden {SITE_CONFIG.googleRating} yıldız · Güncel Maps Değerlendirmeleri
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#0A0A0A]/45" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
