import { Link } from 'react-router-dom'
import { SITE_CONFIG } from '../config/site'

interface BrandLogoProps {
  variant?: 'navbar' | 'footer' | 'compact'
}

export function BrandLogo({ variant = 'navbar' }: BrandLogoProps) {
  if (variant === 'compact') {
    return (
      <div className="inline-flex items-center gap-3.5">
        <img
          src="/images/goker-logo-light.jpg"
          alt={SITE_CONFIG.brandFullName}
          className="h-14 w-auto object-contain brightness-[1.04] contrast-[1.06] mix-blend-multiply"
        />
        <span className="h-9 w-px bg-[#E4E6EB]" />
        <div className="flex flex-col leading-tight">
          <span className="font-display text-xs font-semibold tracking-[0.04em] text-[#0A0A0A]">
            Mustafa GÖKER
          </span>
          <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#6B7280]">
            İkitelli OSB · Özel Servis
          </span>
        </div>
      </div>
    )
  }

  if (variant === 'footer') {
    return (
      <Link to="/" className="group inline-flex items-center gap-4 focus:outline-none">
        <img
          src="/images/goker-logo-light.jpg"
          alt={SITE_CONFIG.brandFullName}
          className="h-20 w-auto object-contain brightness-[1.04] contrast-[1.06] mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.02] sm:h-24"
        />
      </Link>
    )
  }

  return (
    <Link to="/" className="group inline-flex items-center gap-3.5 focus:outline-none">
      <img
        src="/images/goker-logo.png"
        alt={SITE_CONFIG.brandFullName}
        className="h-[56px] w-auto object-contain brightness-[1.08] contrast-[1.05] mix-blend-screen transition-transform duration-300 group-hover:scale-[1.02] sm:h-[64px]"
      />
      <div className="hidden flex-col border-l border-[#2C343F] pl-3.5 leading-none xl:flex">
        <span className="font-display text-[13px] font-medium tracking-[0.02em] text-[#FCFCFD]">
          Mustafa GÖKER
        </span>
        <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#FCFCFD]/60">
          İKİTELLİ OSB · ÖZEL SERVİS
        </span>
      </div>
    </Link>
  )
}
