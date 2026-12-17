interface OemBrand {
  name: string
  category: string
  logoSrc?: string
  renderFallback?: () => React.ReactNode
}

const OEM_BRANDS: OemBrand[] = [
  { name: 'Castrol', category: 'VW Onaylı Motor Yağı', logoSrc: '/images/brands/castrol.svg' },
  { name: 'Shell', category: 'Helix Ultra Motor Yağı', logoSrc: '/images/brands/shell.svg' },
  { name: 'Schaeffler LuK', category: 'Triger, Kavrama & Volan', logoSrc: '/images/brands/schaeffler.svg' },
  { name: 'Varta', category: 'AGM / EFB Akü', logoSrc: '/images/brands/varta.svg' },
  { name: 'Bosch', category: 'Elektrik & Enjeksiyon', logoSrc: '/images/brands/bosch.svg' },
  { name: 'Liqui Moly', category: 'Alman Yağ & Katkı', logoSrc: '/images/brands/liqui-moly.svg' },
  { name: 'Mann-Filter', category: 'Orijinal Filtre Sistemi', logoSrc: '/images/brands/mann-filter.svg' },
  { name: 'Sachs', category: 'Kavrama & Amortisör', logoSrc: '/images/brands/sachs.svg' },
  { name: 'Lemförder', category: 'Süspansiyon & Alt Takım', logoSrc: '/images/brands/lemforder.svg' },
  {
    name: 'ATE',
    category: 'Orijinal Fren Sistemleri',
    renderFallback: () => (
      <svg viewBox="0 0 110 38" className="h-10 w-auto" aria-label="ATE">
        <rect x="6" y="4" width="98" height="30" rx="4" fill="#004B93" />
        <text
          x="55"
          y="25.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Outfit, sans-serif"
          fontSize="19"
          fontWeight="800"
          fontStyle="italic"
          letterSpacing="2"
        >
          ATE
        </text>
      </svg>
    ),
  },
  {
    name: 'Brembo',
    category: 'Performans Fren Diski',
    renderFallback: () => (
      <svg viewBox="0 0 150 38" className="h-9 w-auto" aria-label="Brembo">
        <circle cx="18" cy="19" r="11" fill="none" stroke="#E4002B" strokeWidth="2.8" />
        <path d="M18 8a11 11 0 0 1 9.5 5.6" stroke="#E4002B" strokeWidth="4" fill="none" />
        <text
          x="36"
          y="25"
          fill="#E4002B"
          fontFamily="Outfit, sans-serif"
          fontSize="19"
          fontWeight="800"
          fontStyle="italic"
          letterSpacing="0.3"
        >
          brembo
        </text>
      </svg>
    ),
  },
  { name: 'ZF', category: 'Tiptronic & Aktarma', logoSrc: '/images/brands/zf.svg' },
]

interface OemBrandsStripProps {
  compact?: boolean
}

export function OemBrandsStrip({ compact = false }: OemBrandsStripProps) {
  return (
    <section className={`border-b border-[#E4E6EB] bg-white ${compact ? 'py-14 sm:py-16' : 'py-16 sm:py-20'}`}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
              Kullandığımız Orijinal &amp; OEM Parça Markaları
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4A4A4F] sm:text-base">
              Servisimizde yalnızca Audi / VAG grubunun orijinal (OE) ve fabrika ilk montaj tedarikçisi (OEM)
              faturalı yedek parçaları ile üretici onaylı motor yağları kullanılır.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-[#E4E6EB] shadow-[inset_0_0_0_1px_#E4E6EB] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {OEM_BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="group flex flex-col items-center justify-center bg-white px-5 py-7 text-center transition-colors hover:bg-[#F6F7F9]"
            >
              <div className="flex h-14 items-center justify-center">
                {brand.logoSrc ? (
                  <img
                    src={brand.logoSrc}
                    alt={`${brand.name} logosu`}
                    loading="lazy"
                    className="h-12 w-auto max-w-[152px] object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  brand.renderFallback?.()
                )}
              </div>
              <span className="mt-3 text-xs font-medium text-[#6B7280]">{brand.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
