import { Link } from 'react-router-dom'
import { ArrowRight, Award, CheckCircle2, Cpu, ShieldCheck, Wrench } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'

interface AboutWhoWeAreSectionProps {
  surface?: 'white' | 'gray'
  showAboutCta?: boolean
}

const IDENTITY_POINTS = [
  {
    icon: Award,
    title: 'Yetkili Servis Tecrübesi ve Disiplini',
    description:
      'Yetkili servis geçmişine sahip ekibimizle üretici onarım prosedürlerini, tork değerlerini ve fabrika standartlarını eksiksiz uygularız.',
  },
  {
    icon: Cpu,
    title: 'Doğrudan Teknik Kadro ile Müdahale',
    description:
      'Aracınızı aracıya değil doğrudan teknik ekibimize teslim edersiniz; ODIS diyagnostik ve mekanik tespiti bizzat ustalarımız yapar.',
  },
  {
    icon: ShieldCheck,
    title: 'Yazılı Teklif, Fotoğraflı Süreç ve Garanti',
    description:
      'Onayınız olmadan hiçbir parça değişmez; işlem aşamaları fotoğrafla paylaşılır, çıkan eski parçalar teslimatta gösterilir.',
  },
] as const

export function AboutWhoWeAreSection({
  surface = 'white',
  showAboutCta = false,
}: AboutWhoWeAreSectionProps) {
  const bgClass = surface === 'gray' ? 'bg-[#F6F7F9]' : 'bg-[#FFFFFF]'

  return (
    <section
      id="biz-kimiz"
      className={`border-b border-[#E4E6EB] ${bgClass} py-14 sm:py-20 text-[#0A0A0A]`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Story & Technical Credentials */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#BB0A30]/10 px-3.5 py-1 text-xs font-semibold text-[#BB0A30] shadow-[inset_0_0_0_1px_rgba(187,10,48,0.22)]">
              <Wrench className="h-3.5 w-3.5" />
              <span>Biz Kimiz?</span>
            </div>

            <h2 className="mt-3.5 font-display text-2xl font-medium leading-tight text-[#0A0A0A] sm:text-3xl lg:text-[34px]">
              Yetkili Servis Tecrübesiyle Şekillenen Teknik Uzmanlık
            </h2>

            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#4A4A4F] sm:text-base">
              <strong className="font-semibold text-[#0A0A0A]">{SITE_CONFIG.brandFullName}</strong>,
              İkitelli OSB Bağcılar Güngören Sanayi Sitesi’nde yalnızca{' '}
              <strong className="font-medium text-[#0A0A0A]">
                Audi, Porsche, Volkswagen, Škoda, SEAT ve Cupra
              </strong>{' '}
              araçlara odaklanan uzman bir teknik servis merkezidir. Yetkili servis tecrübesine sahip
              teknik ekibimizle; ezbere parça değişimi yerine ODIS bilgisayarlı arıza tespitiyle
              sorunun kaynağını netleştirir, şeffaf ve faturalı çözüm sunarız.
            </p>

            <div className="mt-6 space-y-3">
              {IDENTITY_POINTS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="audi-card flex items-start gap-4 p-4 sm:p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6F7F9] text-[#BB0A30] shadow-[inset_0_0_0_1px_#E4E6EB]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.7} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#0A0A0A] sm:text-[15px]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A4A4F] sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/randevu?hizmet=odis-diyagnostik" className="audi-btn-primary">
                <span>Ücretsiz ODIS Tespiti Al</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              {showAboutCta ? (
                <Link to="/hakkimizda" className="audi-btn-secondary">
                  <span>Referanslar &amp; Atölye Galerisi</span>
                </Link>
              ) : (
                <Link to="/iletisim" className="audi-btn-secondary">
                  <span>Atölyemize Yol Tarifi</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right: Real Workshop Photo + Technical Summary Card */}
          <div className="space-y-4 lg:col-span-5">
            <div className="audi-card overflow-hidden p-2.5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#F6F7F9]">
                <img
                  src="/images/showcase/real-workshop-light.jpg"
                  alt="Mustafa Göker Özel Audi ve VAG Servisi teknik ekibi ve atölye alanı"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 pb-1.5 pt-3 text-xs text-[#4A4A4F]">
                <span className="font-medium text-[#0A0A0A]">Mustafa GÖKER Teknik Atölye</span>
                <span className="font-mono text-[11px] text-[#6B7280]">İkitelli OSB · 8. Blok No: 32</span>
              </div>
            </div>

            <div className="audi-card grid grid-cols-2 gap-3 p-4 sm:p-5">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BB0A30]" />
                <div>
                  <div className="text-xs font-semibold text-[#0A0A0A]">VAG Grubu Uzmanlığı</div>
                  <div className="mt-0.5 text-[11px] text-[#4A4A4F]">
                    Audi · Porsche · VW · Škoda · SEAT · Cupra
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BB0A30]" />
                <div>
                  <div className="text-xs font-semibold text-[#0A0A0A]">Esnek Servis Saatleri</div>
                  <div className="mt-0.5 text-[11px] text-[#4A4A4F]">
                    Hafta içi 22:00’ye, Cmt 20:00’ye kadar açık
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
