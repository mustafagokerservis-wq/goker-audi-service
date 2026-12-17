import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  Clock,
  Cog,
  Cpu,
  Disc,
  Flame,
  Shield,
  Wrench,
} from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { MaintenancePlanner } from '../components/MaintenancePlanner'
import { ModelShowcaseStrip } from '../components/ModelShowcaseStrip'
import { OemBrandsStrip } from '../components/OemBrandsStrip'
import { PROCESS_STEPS, SERVICES } from '../data/services'

const ICON_MAP = {
  wrench: Wrench,
  cog: Cog,
  cpu: Cpu,
  flame: Flame,
  disc: Disc,
  shield: Shield,
} as const

const PERIODIC_CHECKLIST = [
  'Üretici onaylı (VW 504/507 veya 508/509) LongLife motor yağı değişimi',
  'Orijinal / OEM yağ filtresi, hava filtresi ve polen filtresi değişimi',
  'Dizel ve benzinli araçlarda kilometreye uygun yakıt filtresi kontrol/değişimi',
  'ODIS cihazı ile tüm kontrol ünitelerinde kapsamlı arıza taraması',
  'Ön ve arka fren disk / balata aşınma kalınlığı ölçümü',
  'Alt takım, salıncak, rotil, aks körükleri ve süspansiyon boşluk kontrolü',
  'Motor, şanzıman ve soğutma hatlarında yağ / su kaçağı kontrolü',
  'Antifriz donma derecesi ve soğutma sıvısı seviye kontrolü',
  'Akü sağlık (SOH) ve şarj dinamosu voltaj testi',
  'Fren hidroliği nem oranı, direksiyon ve cam suyu seviyelerinin tamamlanması',
  'Dijital servis periyodu sıfırlama ve servis geçmişi kaydı',
  'Çıkan eski parçaların gösterilmesi, yol testi ve teslimat',
]

export function ServicesPage() {
  const navigate = useNavigate()

  return (
    <div className="bg-[#FFFFFF] text-[#0A0A0A]">
      <PageHeader
        eyebrow="Hizmetler & Bakım"
        breadcrumbLabel="Hizmetler & Bakım"
        title="Audi & VAG Grubu Özel Servis Hizmetleri"
        description="Ücretsiz ODIS arıza tespitinden periyodik bakıma, S-Tronic/DSG şanzıman onarımından motor mekaniğine kadar tüm işlemler faturalı ve garantili olarak yürütülür."
      />

      {/* 6 Services Grid */}
      <section className="border-b border-[#E4E6EB] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = ICON_MAP[service.iconName]
              const isFreeDiag = service.id === 'odis-diyagnostik'
              return (
                <article
                  key={service.id}
                  className={`audi-card flex h-full flex-col justify-between p-7 transition-transform duration-300 hover:-translate-y-0.5 ${
                    isFreeDiag ? 'ring-1 ring-[#BB0A30]/70' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB]">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                          isFreeDiag
                            ? 'bg-[#BB0A30] text-white'
                            : 'bg-[#FFFFFF] text-[#0A0A0A]/75 shadow-[inset_0_0_0_1px_#E4E6EB]'
                        }`}
                      >
                        {service.tag}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-xl font-normal text-[#0A0A0A]">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#0A0A0A]/70">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#E4E6EB] pt-4">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-[#0A0A0A]/85"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#BB0A30]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E4E6EB] pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#0A0A0A]/55">
                      <Clock className="h-3.5 w-3.5" />
                      {service.duration}
                    </span>

                    <button
                      type="button"
                      onClick={() => navigate(`/randevu?hizmet=${service.id}`)}
                      className="audi-text-cta cursor-pointer text-xs"
                    >
                      <span>Randevu Al</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive KM Maintenance Planner */}
      <MaintenancePlanner />

      {/* Model & Series Showcase */}
      <ModelShowcaseStrip />

      {/* 12-Item Periodic Maintenance Checklist */}
      <section className="border-b border-[#E4E6EB] bg-[#F6F7F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-normal text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
              Periyodik Bakımda Uygulanan 12 Standart Kontrol
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#0A0A0A]/70">
              Her periyodik bakımda aşağıdaki 12 kontrol standart olarak uygulanır ve çıkan eski
              parçalar teslimatta tarafınıza gösterilir.
            </p>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden rounded-[20px] bg-[#E4E6EB] shadow-[inset_0_0_0_1px_#E4E6EB] sm:grid-cols-2 lg:grid-cols-3">
            {PERIODIC_CHECKLIST.map((item) => (
              <div key={item} className="flex items-start gap-3 bg-[#FFFFFF] p-5 text-sm text-[#0A0A0A]/80">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#BB0A30]" />
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OEM Brands Strip */}
      <OemBrandsStrip compact />

      {/* 4-Step Process */}
      <section className="bg-[#F6F7F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <h2 className="font-display text-2xl font-normal text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
            Aracınızı Bıraktığınızda Süreç Nasıl İlerler?
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div key={item.title} className="audi-card p-6 sm:p-7">
                <h3 className="font-display text-base font-normal text-[#0A0A0A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0A0A0A]/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
