import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

interface PageHeaderProps {
  eyebrow: string
  title: string
  description: string
  breadcrumbLabel?: string
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageHeaderProps) {
  return (
    <section className="border-b border-[#E4E6EB] bg-[#F6F7F9] pb-12 pt-28 sm:pb-16 lg:pt-36">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <nav
          aria-label="Sayfa konumu"
          className="mb-4 flex items-center gap-1.5 text-xs text-[#0A0A0A]/60"
        >
          <Link to="/" className="transition-colors hover:text-[#0A0A0A]">
            Ana Sayfa
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#0A0A0A]/40" />
          <span className="font-medium text-[#0A0A0A]">{breadcrumbLabel ?? eyebrow}</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="font-display text-3xl font-normal text-[#0A0A0A] sm:text-4xl lg:text-[42px] lg:leading-[1.2]">
            {title}
          </h1>
          <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-[#0A0A0A]/70">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
