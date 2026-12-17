import { Link } from 'react-router-dom'
import { ArrowUp, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { BrandLogo } from './BrandLogo'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-white pb-24 pt-12 text-[#0A0A0A] md:pb-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* Top Bar with Audi-style "Yukarı Çık" pill anchor */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E6EB] pb-8">
          <BrandLogo variant="footer" />

          <button
            type="button"
            onClick={scrollToTop}
            className="audi-btn-secondary !min-h-[40px] cursor-pointer !px-4 !py-2 text-xs"
          >
            <span>Başa Dön</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 4-Column Corporate Directory */}
        <div className="grid gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-[#0A0A0A]/70">
              İkitelli OSB’de Audi, Porsche, Volkswagen, Škoda, SEAT ve Cupra araçlar için
              üretici standartlarında periyodik bakım, şanzıman servisi, mekanik onarım ve
              ücretsiz ODIS arıza tespiti.
            </p>

            <div className="audi-surface mt-6 p-5">
              <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#0A0A0A]/55">
                Çalışma Saatleri
              </div>
              <div className="mt-3 space-y-2 text-xs">
                {SITE_CONFIG.workingHours.map((row) => (
                  <div key={row.day} className="flex items-center justify-between">
                    <span className="text-[#0A0A0A]/70">{row.day}</span>
                    <span
                      className={`font-mono font-medium ${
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

          <div className="md:col-span-3">
            <div className="text-sm font-normal text-[#0A0A0A]">Servis Hizmetleri</div>
            <ul className="mt-4 space-y-3 text-sm text-[#0A0A0A]/70">
              <li>
                <Link to="/randevu?hizmet=periyodik-bakim" className="audi-link hover:text-[#0A0A0A]">
                  Periyodik Bakım &amp; Yağ Servisi
                </Link>
              </li>
              <li>
                <Link to="/randevu?hizmet=stronic-sanziman" className="audi-link hover:text-[#0A0A0A]">
                  S-Tronic &amp; DSG Şanzıman
                </Link>
              </li>
              <li>
                <Link to="/randevu?hizmet=odis-diyagnostik" className="audi-link hover:text-[#0A0A0A]">
                  Ücretsiz ODIS Arıza Tespiti
                </Link>
              </li>
              <li>
                <Link to="/randevu?hizmet=motor-mekanik" className="audi-link hover:text-[#0A0A0A]">
                  Motor Mekanik &amp; Revizyon
                </Link>
              </li>
              <li>
                <Link to="/randevu?hizmet=fren-suspansiyon" className="audi-link hover:text-[#0A0A0A]">
                  Fren, Süspansiyon &amp; Quattro
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-sm font-normal text-[#0A0A0A]">Kurumsal</div>
            <ul className="mt-4 space-y-3 text-sm text-[#0A0A0A]/70">
              <li>
                <Link to="/" className="audi-link hover:text-[#0A0A0A]">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link to="/hizmetler" className="audi-link hover:text-[#0A0A0A]">
                  Hizmetler &amp; Bakım Planlayıcı
                </Link>
              </li>
              <li>
                <Link to="/hakkimizda" className="audi-link hover:text-[#0A0A0A]">
                  Referanslar &amp; Yorumlar
                </Link>
              </li>
              <li>
                <Link to="/rehber" className="audi-link hover:text-[#0A0A0A]">
                  Teknik Bilgi Merkezi
                </Link>
              </li>
              <li>
                <Link to="/randevu" className="audi-link hover:text-[#0A0A0A]">
                  Online Randevu
                </Link>
              </li>
              <li>
                <Link to="/iletisim" className="audi-link hover:text-[#0A0A0A]">
                  İletişim &amp; Konum
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-sm font-normal text-[#0A0A0A]">İletişim &amp; Konum</div>
            <div className="mt-4 space-y-3.5 text-sm text-[#0A0A0A]/70">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2.5 font-mono text-[13px] font-medium text-[#0A0A0A] transition-colors hover:text-[#0A0A0A]/80"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#0A0A0A]/55" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={SITE_CONFIG.emailHref}
                className="flex items-center gap-2.5 font-mono text-xs transition-colors hover:text-[#0A0A0A]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#0A0A0A]/55" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.mapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-[#0A0A0A]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]/55" />
                <span className="leading-relaxed">{SITE_CONFIG.addressLine}</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 font-mono text-xs transition-colors hover:text-[#0A0A0A]"
              >
                <Instagram className="h-4 w-4 shrink-0 text-[#0A0A0A]/55" />
                {SITE_CONFIG.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E4E6EB] pt-6 text-xs text-[#0A0A0A]/55 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.brandFullName}. Tüm hakları saklıdır.
          </div>
          <div className="text-[11px] text-[#0A0A0A]/50">
            Bağımsız özel servis hizmetidir; marka adları ve logoları ilgili hak sahiplerine aittir.
          </div>
        </div>
      </div>
    </footer>
  )
}
