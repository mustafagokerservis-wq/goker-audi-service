import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Clock, Instagram, MapPin, Menu, Phone, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { isServiceOpenNow, SITE_CONFIG } from '../config/site'

const NAV_LINKS = [
  { label: 'Ana Sayfa', to: '/' },
  { label: 'Hizmetler & Bakım', to: '/hizmetler' },
  { label: 'Referanslar & Yorumlar', to: '/hakkimizda' },
  { label: 'Teknik Rehber', to: '/rehber' },
  { label: 'İletişim', to: '/iletisim' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const status = isServiceOpenNow()

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_12px_32px_rgba(0,0,0,0.45)]' : ''
      }`}
    >
      {/* Top Corporate Utility Ribbon (Desktop) */}
      <div className="hidden border-b border-[#2C343F]/70 bg-[#0E1116] text-[#FCFCFD]/70 lg:block">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-6 text-xs">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2 font-medium text-[#FCFCFD]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status.isOpen ? 'bg-emerald-400' : 'bg-zinc-500'
                }`}
              />
              {status.label}
            </span>
            <Link
              to="/iletisim"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FCFCFD]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#FCFCFD]/50" />
              <span>İkitelli OSB · Bağcılar Güngören Sanayi Sitesi, 8. Blok No: 32</span>
            </Link>
          </div>

          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#FCFCFD]/50" />
              <span>Pzt–Cum 08:30–22:00 · Cmt 08:30–20:00</span>
            </span>
            <span className="h-3 w-px bg-[#2C343F]" />
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FCFCFD]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#BB0A30]" />
              <span>{SITE_CONFIG.instagramHandle}</span>
            </a>
            <span className="h-3 w-px bg-[#2C343F]" />
            <a
              href={SITE_CONFIG.phoneHref}
              className="font-medium text-[#FCFCFD] transition-colors hover:text-[#FCFCFD]/80"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Obsidian Navigation Bar (72px Audi Standard) */}
      <div className="border-b border-[#2C343F]/60 bg-[#020304]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6">
          <BrandLogo />

          <nav className="hidden h-full items-center gap-7 xl:gap-8 lg:flex" aria-label="Ana Menü">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.to) ||
                    (link.to === '/hakkimizda' && pathname.startsWith('/referanslar'))
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={`relative flex h-full items-center text-[14px] transition-colors ${
                    isActive
                      ? 'font-medium text-[#FCFCFD]'
                      : 'font-normal text-[#FCFCFD]/70 hover:text-[#FCFCFD]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="audi-nav-indicator"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FCFCFD]"
                    />
                  )}
                </NavLink>
              )
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/randevu"
              className="audi-btn-primary !min-h-[42px] !px-5 !py-2.5 text-[13px]"
            >
              <span>Online Randevu</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#181D25] text-[#FCFCFD] shadow-[inset_0_0_0_1px_#2C343F] transition-colors hover:bg-[#232A34] lg:hidden"
            aria-label="Menüyü aç veya kapat"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[#2C343F] bg-[#0E1116] px-4 pb-6 pt-4 shadow-2xl lg:hidden"
          >
            <div className="mb-4 flex items-center justify-between rounded-2xl bg-[#181D25] px-3.5 py-2.5 text-xs text-[#FCFCFD]/70 shadow-[inset_0_0_0_1px_#2C343F]">
              <span className="inline-flex items-center gap-2 font-medium text-[#FCFCFD]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    status.isOpen ? 'bg-emerald-400' : 'bg-zinc-500'
                  }`}
                />
                {status.label}
              </span>
            </div>

            <nav className="flex flex-col divide-y divide-[#2C343F]">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 text-base transition-colors ${
                      isActive
                        ? 'font-medium text-[#FCFCFD]'
                        : 'font-normal text-[#FCFCFD]/70 hover:text-[#FCFCFD]'
                    }`
                  }
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#FCFCFD]/45" />
                </NavLink>
              ))}
            </nav>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <a href={SITE_CONFIG.phoneHref} className="audi-btn-call !min-h-[44px]">
                <Phone className="h-4 w-4" />
                <span>Ara</span>
              </a>
              <Link to="/randevu" className="audi-btn-primary !min-h-[44px]">
                <span>Randevu Al</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
