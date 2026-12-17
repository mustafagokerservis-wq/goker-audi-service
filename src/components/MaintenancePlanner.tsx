import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Check, Clock, MessageCircle, ShieldCheck } from 'lucide-react'
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site'

type EngineType = 'benzin' | 'dizel' | 'hibrit'
type KmMilestone = '15000' | '30000' | '60000' | '90000' | '120000'

const ENGINE_OPTIONS: { id: EngineType; label: string; spec: string }[] = [
  { id: 'benzin', label: 'TFSI / TSI Benzin', spec: 'VW 504.00 / 508.00' },
  { id: 'dizel', label: 'TDI Dizel', spec: 'VW 507.00 / 509.00' },
  { id: 'hibrit', label: 'Mild-Hybrid / e-tron', spec: '48V MHEV & Termal' },
]

const KM_OPTIONS: { id: KmMilestone; label: string; tag: string }[] = [
  { id: '15000', label: '15.000 km', tag: 'Standart' },
  { id: '30000', label: '30.000 km', tag: 'Genişletilmiş' },
  { id: '60000', label: '60.000 km', tag: 'Şanzıman Dahil' },
  { id: '90000', label: '90.000 km', tag: 'Kapsamlı' },
  { id: '120000', label: '120.000+ km', tag: 'Ağır Bakım' },
]

interface MaintenancePlan {
  duration: string
  oilSpec: string
  standardItems: string[]
  criticalItems: string[]
  suggestedServiceId: string
}

function getMaintenancePlan(engine: EngineType, km: KmMilestone): MaintenancePlan {
  const engineInfo = ENGINE_OPTIONS.find((e) => e.id === engine) ?? ENGINE_OPTIONS[0]

  const standardItems =
    engine === 'hibrit'
      ? [
          '48V Mild-Hybrid / yüksek voltaj güvenlik & batarya sağlık taraması',
          'Aktif karbonlu polen filtresi değişimi ve klima kanalı kontrolü',
          'Rejeneratif & hidrolik fren balata / disk kalınlık ölçümü',
          'ODIS dijital servis kaydı ve yazılım güncelleme kontrolü',
        ]
      : [
          `Üretici onaylı (${engineInfo.spec}) LongLife motor yağı değişimi`,
          'Orijinal / OEM yağ filtresi, hava filtresi ve aktif karbonlu polen filtresi',
          'Ön-arka fren disk/balata aşınma ve alt takım boşluk kontrolü',
          'Antifriz donma derecesi, akü (SOH) testi ve dijital servis sıfırlama',
        ]

  if (engine === 'dizel' && (km === '30000' || km === '60000' || km === '90000' || km === '120000')) {
    standardItems.push('Dizel yakıt filtresi değişimi ve DPF / AdBlue basınç değeri kontrolü')
  }

  const criticalByKm: Record<KmMilestone, { duration: string; items: string[]; serviceId: string }> = {
    '15000': {
      duration: '1.5 – 2 Saat',
      serviceId: 'periyodik-bakim',
      items: [
        'Tüm elektronik kontrol ünitelerinde ücretsiz ODIS arıza taraması',
        'Motor, şanzıman ve soğutma hatlarında sızdırmazlık kontrolü',
        'Lastik diş derinliği, rot ayarı ön kontrolü ve sıvı seviye tamamlama',
      ],
    },
    '30000': {
      duration: '2 – 2.5 Saat',
      serviceId: 'periyodik-bakim',
      items: [
        'Fren hidroliği nem oranı ölçümü ve gerekirse değişimi (2 yıl / 30.000 km)',
        engine === 'benzin'
          ? 'Ateşleme bobini ve buji ön sağlık kontrolü'
          : 'DPF doluluk oranı, enjektör sapma değerleri ve turbo hortum kontrolü',
        'Süspansiyon burçları, salıncak ve aks körükleri detaylı lift muayenesi',
      ],
    },
    '60000': {
      duration: '3.5 – 5 Saat',
      serviceId: 'stronic-sanziman',
      items: [
        'Islak kavrama S-Tronic / DSG şanzıman yağı ve filtresi değişimi + ODIS temel ayar',
        engine === 'benzin'
          ? 'Orijinal iridyum / platin buji seti değişimi'
          : 'Yakıt sistemi yüksek basınç ve kızdırma bujisi ODIS testi',
        'Quattro / Haldex diferansiyel yağı ve fren hidroliği yenileme kontrolü',
      ],
    },
    '90000': {
      duration: '2.5 – 4 Saat',
      serviceId: 'periyodik-bakim',
      items: [
        'V kayışı, gergi rulmanı ve alternatör kasnağı aşınma kontrolü',
        'Devirdaim ve termostat gövdesinde soğutma sıvısı kaçak testi',
        'Ön-arka fren disk & balata seti detaylı mikrometre ölçümü',
      ],
    },
    '120000': {
      duration: '5 – 8 Saat',
      serviceId: 'motor-mekanik',
      items: [
        'Triger kayışı / zincir seti, devirdaim pompası ve gergi rulmanları ağır bakımı',
        'S-Tronic / DSG şanzıman yağı, mekatronik basınç ve kavrama adaptasyon kontrolü',
        'Soğutma sıvısı yenileme, turbo basıncı ve tüm alt takım sessizlik revizyonu',
      ],
    },
  }

  const chosen = criticalByKm[km]
  return {
    duration: chosen.duration,
    oilSpec: engineInfo.spec,
    standardItems,
    criticalItems: chosen.items,
    suggestedServiceId: chosen.serviceId,
  }
}

export function MaintenancePlanner() {
  const navigate = useNavigate()
  const [brand, setBrand] = useState<string>('Audi')
  const [engine, setEngine] = useState<EngineType>('benzin')
  const [km, setKm] = useState<KmMilestone>('60000')

  const plan = useMemo(() => getMaintenancePlan(engine, km), [engine, km])
  const engineLabel = ENGINE_OPTIONS.find((e) => e.id === engine)?.label ?? ''
  const kmLabel = KM_OPTIONS.find((k) => k.id === km)?.label ?? ''

  const waHref = buildWhatsAppUrl(
    `Merhaba Mustafa Göker Özel Servis, ${brand} (${engineLabel}) aracım ${kmLabel} bakımında. Bakım paketi ve net fiyat bilgisi alabilir miyim?`
  )

  const handleBookWithPlan = () => {
    const note = `${kmLabel} Bakım Planı (${engineLabel})`
    navigate(
      `/randevu?marka=${encodeURIComponent(brand)}&km=${encodeURIComponent(km)}&hizmet=${encodeURIComponent(plan.suggestedServiceId)}&not=${encodeURIComponent(note)}`
    )
  }

  return (
    <section id="bakim-planlayici" className="border-b border-[#E4E6EB] bg-[#F6F7F9] py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-normal text-[#0A0A0A] sm:text-[28px] sm:leading-[40px]">
            Kilometreye Göre Periyodik Bakım Planlayıcı
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]/70 sm:text-base">
            Markanızı, motor tipinizi ve güncel kilometrenizi seçin; üretici standartlarına göre
            hangi bakım ve kontrollerin gerektiğini anında görün.
          </p>
        </div>

        <div className="mt-8 grid gap-7 lg:grid-cols-12">
          {/* Left Selector Controls */}
          <div className="audi-card space-y-6 p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="text-xs font-medium text-[#0A0A0A]">Araç Markası</div>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {SITE_CONFIG.supportedBrands.map((b) => {
                  const active = brand === b
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBrand(b)}
                      className={`cursor-pointer rounded-full px-3 py-2.5 text-xs font-normal transition-colors ${
                        active
                          ? 'bg-[#0A0A0A] text-white'
                          : 'bg-[#FFFFFF] text-[#0A0A0A]/70 shadow-[inset_0_0_0_1px_#E4E6EB] hover:bg-[#F6F7F9] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {b}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="border-t border-[#E4E6EB] pt-5">
              <div className="text-xs font-medium text-[#0A0A0A]">Motor / Sistem Tipi</div>
              <div className="mt-2.5 space-y-2">
                {ENGINE_OPTIONS.map((opt) => {
                  const active = engine === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setEngine(opt.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left transition-colors ${
                        active
                          ? 'bg-[#0A0A0A] text-white'
                          : 'bg-[#FFFFFF] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] hover:bg-[#F6F7F9]'
                      }`}
                    >
                      <span className="text-sm font-normal">{opt.label}</span>
                      <span
                        className={`text-xs ${active ? 'text-white/75' : 'text-[#0A0A0A]/55'}`}
                      >
                        {opt.spec}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="border-t border-[#E4E6EB] pt-5">
              <div className="text-xs font-medium text-[#0A0A0A]">Güncel Kilometre Aralığı</div>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {KM_OPTIONS.map((opt) => {
                  const active = km === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setKm(opt.id)}
                      className={`cursor-pointer rounded-2xl px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[#0A0A0A] text-white'
                          : 'bg-[#FFFFFF] text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] hover:bg-[#F6F7F9]'
                      }`}
                    >
                      <div className="text-xs font-medium">{opt.label}</div>
                      <div
                        className={`mt-0.5 text-[11px] ${
                          active ? 'text-white/75' : 'text-[#0A0A0A]/55'
                        }`}
                      >
                        {opt.tag}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Service Recommendation Sheet */}
          <div className="audi-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E6EB] pb-5">
                <div>
                  <h3 className="font-display text-2xl font-normal text-[#0A0A0A]">
                    {brand} · {kmLabel} Bakımı
                  </h3>
                  <div className="mt-1 text-xs text-[#0A0A0A]/70">
                    {engineLabel} · Standart: <span className="font-medium text-[#0A0A0A]">{plan.oilSpec}</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2 text-xs font-normal text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB]">
                  <Clock className="h-3.5 w-3.5 text-[#0A0A0A]/60" />
                  <span>{plan.duration}</span>
                </div>
              </div>

              <div className="mt-6 grid gap-7 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-medium text-[#0A0A0A]">Standart Bakım Kalemleri</div>
                  <ul className="mt-3 space-y-2.5">
                    {plan.standardItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0A0A0A]/75 sm:text-[13px]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A0A0A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#0A0A0A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF3E41]" />
                    <span>{kmLabel} Kritik Kontrolleri</span>
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {plan.criticalItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0A0A0A]/75 sm:text-[13px]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#BB0A30]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="audi-surface mt-6 flex items-start gap-3 px-4 py-3.5 text-xs leading-relaxed text-[#0A0A0A]/70">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]" />
                <span>
                  <strong className="font-medium text-[#0A0A0A]">Her bakımda standart:</strong>{' '}
                  Ücretsiz ODIS arıza taraması, yazılı ön teklif onayı ve teslimatta çıkan eski
                  parçaların gösterimi.
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-[#E4E6EB] pt-6 sm:flex-row">
              <button
                type="button"
                onClick={handleBookWithPlan}
                className="audi-btn-primary flex-1 cursor-pointer"
              >
                <span>Bu Planla Randevu Oluştur</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="audi-btn-secondary"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                <span>WhatsApp’tan Fiyat Al</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
