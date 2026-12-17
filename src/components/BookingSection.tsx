import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Lock,
  MailCheck,
  MessageCircle,
  Shield,
  User,
  Wrench,
  X,
} from 'lucide-react'
import { AUDI_MODELS, SERVICES } from '../data/services'
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site'
import {
  BOOKED_SLOTS_STORAGE_KEY,
  type BookedSlotsMap,
  fetchRemoteBookedSlots,
  formatLocalIsoDate,
  getAvailableSlotsForDate,
  getSlotsForDate,
  groupSlotsByPeriod,
  isSlotBooked,
  isSlotInPast,
  loadBookedSlots,
  reserveSlotLocally,
  reserveSlotOnServer,
} from '../lib/bookingSlots'
import { BrandLogo } from './BrandLogo'

interface BookingSectionProps {
  preselectedServiceId: string | null
  preselectedBrand?: string | null
  preselectedModel: string | null
  preselectedKm?: string | null
  preselectedNote?: string | null
  embeddedInPage?: boolean
}

interface SavedBooking {
  code: string
  brand: string
  model: string
  year: string
  plate: string
  km: string
  services: string[]
  date: string
  time: string
  customerName: string
  phone: string
  note: string
  createdAt: string
  emailStatus: 'sending' | 'sent' | 'failed'
}

const STORAGE_KEY = 'mustafa_goker_last_booking_v3'

function getNextServiceDays(
  count = 6
): { iso: string; dayShort: string; label: string; isSaturday: boolean }[] {
  const days: { iso: string; dayShort: string; label: string; isSaturday: boolean }[] = []
  const cursor = new Date()
  const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']
  const monthNames = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']

  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      const iso = formatLocalIsoDate(cursor)
      days.push({
        iso,
        dayShort: dayNames[cursor.getDay()],
        label: `${cursor.getDate()} ${monthNames[cursor.getMonth()]}`,
        isSaturday: cursor.getDay() === 6,
      })
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return days
}

const BRAND_MODEL_OPTIONS: Record<string, readonly string[]> = {
  Audi: AUDI_MODELS,
  Porsche: ['Porsche Macan', 'Porsche Cayenne', 'Porsche Panamera', 'Porsche Taycan', 'Porsche 911 / 718'],
  Volkswagen: ['VW Golf', 'VW Passat', 'VW Tiguan', 'VW Touareg', 'VW Arteon', 'VW T-Roc / Polo'],
  Škoda: ['Škoda Octavia', 'Škoda Superb', 'Škoda Kodiaq', 'Škoda Karoq', 'Škoda Kamiq'],
  SEAT: ['SEAT Leon', 'SEAT Ateca', 'SEAT Ibiza', 'SEAT Arona', 'SEAT Tarraco'],
  Cupra: ['Cupra Formentor', 'Cupra Leon', 'Cupra Ateca', 'Cupra Born'],
}

export function BookingSection({
  preselectedServiceId,
  preselectedBrand = null,
  preselectedModel,
  preselectedKm = null,
  preselectedNote = null,
  embeddedInPage = false,
}: BookingSectionProps) {
  const serviceDays = useMemo(() => getNextServiceDays(6), [])
  const sectionRef = useRef<HTMLElement | null>(null)

  const [brand, setBrand] = useState<string>('Audi')
  const [model, setModel] = useState<string>('Audi A4')
  const [year, setYear] = useState<string>('2021')
  const [plate, setPlate] = useState<string>('')
  const [km, setKm] = useState<string>('')
  const [selectedServices, setSelectedServices] = useState<string[]>(['periyodik-bakim'])
  const [bookedSlots, setBookedSlots] = useState<BookedSlotsMap>(() => loadBookedSlots())
  const [date, setDate] = useState<string>(
    () =>
      serviceDays.find((d) => getAvailableSlotsForDate(d.iso, bookedSlots).length > 0)?.iso ??
      serviceDays[0]?.iso ??
      ''
  )
  const [time, setTime] = useState<string>(
    () => getAvailableSlotsForDate(date, bookedSlots)[0] ?? ''
  )
  const [customerName, setCustomerName] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [note, setNote] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const [kvkkOpen, setKvkkOpen] = useState(false)
  const [liveSyncActive, setLiveSyncActive] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [nowTick, setNowTick] = useState(() => Date.now())
  const [confirmed, setConfirmed] = useState<SavedBooking | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return null
      const parsed = JSON.parse(raw) as SavedBooking
      const todayIso = formatLocalIsoDate(new Date())
      if (!parsed?.date || parsed.date < todayIso) {
        localStorage.removeItem(STORAGE_KEY)
        return null
      }
      return parsed
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (!kvkkOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setKvkkOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [kvkkOpen])

  useEffect(() => {
    let active = true
    const syncFromServer = async () => {
      const remote = await fetchRemoteBookedSlots()
      if (active && remote) {
        setBookedSlots(remote)
        setLiveSyncActive(true)
      }
    }
    void syncFromServer()

    const onVisibilityChange = () => {
      if (!document.hidden) {
        void syncFromServer()
      }
    }
    const pollTimer = window.setInterval(() => {
      setNowTick(Date.now())
      void syncFromServer()
    }, 20_000)

    const onStorage = (e: StorageEvent) => {
      if (e.key === BOOKED_SLOTS_STORAGE_KEY) {
        setBookedSlots(loadBookedSlots())
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('storage', onStorage)
    return () => {
      active = false
      window.clearInterval(pollTimer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const availableSlots = useMemo(
    () => getAvailableSlotsForDate(date, bookedSlots, new Date(nowTick)),
    [date, bookedSlots, nowTick]
  )

  useEffect(() => {
    if (!time || !availableSlots.includes(time)) {
      setTime(availableSlots[0] ?? '')
    }
  }, [availableSlots, time])

  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedServices((prev) =>
        prev.includes(preselectedServiceId) ? prev : [...prev, preselectedServiceId]
      )
      setConfirmed(null)
    }
  }, [preselectedServiceId])

  useEffect(() => {
    if (preselectedBrand && BRAND_MODEL_OPTIONS[preselectedBrand]) {
      setBrand(preselectedBrand)
      const list = BRAND_MODEL_OPTIONS[preselectedBrand]
      if (!preselectedModel || !list.includes(preselectedModel)) {
        setModel(list[0])
      }
      setConfirmed(null)
    }
  }, [preselectedBrand, preselectedModel])

  useEffect(() => {
    if (preselectedModel) {
      const matchingBrand = Object.entries(BRAND_MODEL_OPTIONS).find(([, list]) =>
        list.includes(preselectedModel)
      )
      if (matchingBrand) {
        setBrand(matchingBrand[0])
        setModel(preselectedModel)
      } else if (!preselectedBrand) {
        setBrand('Audi')
        setModel(preselectedModel)
      }
      setConfirmed(null)
    }
  }, [preselectedModel, preselectedBrand])

  useEffect(() => {
    if (preselectedKm) {
      setKm(preselectedKm)
      setConfirmed(null)
    }
  }, [preselectedKm])

  useEffect(() => {
    if (preselectedNote) {
      setNote(preselectedNote)
      setConfirmed(null)
    }
  }, [preselectedNote])

  const handleBrandChange = (nextBrand: string) => {
    setBrand(nextBrand)
    const list = BRAND_MODEL_OPTIONS[nextBrand] ?? AUDI_MODELS
    setModel(list[0])
  }

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id]
    )
  }

  const selectedServiceNames = useMemo(
    () =>
      selectedServices
        .map((id) => SERVICES.find((s) => s.id === id)?.shortTitle)
        .filter((v): v is string => Boolean(v)),
    [selectedServices]
  )

  const displayVehicleName =
    model.toLowerCase().startsWith(brand.toLowerCase()) ||
    (brand === 'Volkswagen' && model.startsWith('VW '))
      ? model
      : `${brand} ${model}`

  const formatSummaryText = (saved?: SavedBooking | null) => {
    const summaryVehicle = saved ? saved.model : displayVehicleName
    const summaryYear = saved ? saved.year : year
    const summaryPlate = saved ? saved.plate : plate.trim().toUpperCase()
    const summaryKm = saved ? saved.km : km.trim()
    const summaryServices = saved ? saved.services : selectedServiceNames
    const summaryDate = saved ? saved.date : date
    const summaryTime = saved ? saved.time : time || 'Belirtilmedi'
    const summaryName = saved ? saved.customerName : customerName.trim()
    const summaryPhone = saved ? saved.phone : phone.trim()
    const summaryNote = saved ? saved.note : note.trim()

    const lines = [
      `${SITE_CONFIG.brandFullName} — Online Randevu Talebi`,
      saved?.code ? `Randevu Kodu: ${saved.code}` : null,
      `Araç: ${summaryVehicle}${summaryYear ? ` (${summaryYear})` : ''}`,
      summaryPlate ? `Plaka: ${summaryPlate}` : null,
      summaryKm ? `Kilometre: ${summaryKm} km` : null,
      `Talep Edilen İşlemler: ${summaryServices.join(', ')}`,
      `Tarih / Saat: ${summaryDate} · ${summaryTime}`,
      summaryName ? `Ad Soyad: ${summaryName}` : null,
      summaryPhone ? `Telefon: ${summaryPhone}` : null,
      summaryNote ? `Not: ${summaryNote}` : null,
    ]
    return lines.filter(Boolean).join('\n')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    if (!customerName.trim() || !phone.trim()) {
      setError('Lütfen adınız soyadınız ve telefon numaranızı girin.')
      return
    }
    if (!time) {
      setError('Lütfen müsait bir randevu saati seçin.')
      return
    }
    const latestBooked = loadBookedSlots()
    if (isSlotBooked(latestBooked, date, time) || isSlotInPast(date, time)) {
      setBookedSlots(latestBooked)
      setError('Seçtiğiniz saat doldu veya geçti. Lütfen başka bir müsait saat seçin.')
      return
    }
    setError('')
    setSubmitting(true)

    const code = `GKR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    const serverResult = await reserveSlotOnServer(date, time, code)

    if (serverResult.status === 'conflict') {
      setBookedSlots(serverResult.bookedSlots ?? loadBookedSlots())
      setSubmitting(false)
      setError(
        serverResult.message ||
          'Bu saat az önce başka bir müşteri tarafından alındı. Lütfen müsait başka bir saat seçin.'
      )
      return
    }

    const updatedBooked = serverResult.bookedSlots ?? reserveSlotLocally(date, time)
    if (serverResult.status === 'reserved') {
      setLiveSyncActive(true)
    }
    setBookedSlots(updatedBooked)
    setSubmitting(false)

    const booking: SavedBooking = {
      code,
      brand,
      model: displayVehicleName,
      year,
      plate: plate.trim().toUpperCase(),
      km: km.trim(),
      services: selectedServiceNames,
      date,
      time,
      customerName: customerName.trim(),
      phone: phone.trim(),
      note: note.trim(),
      createdAt: new Date().toLocaleString('tr-TR'),
      emailStatus: 'sending',
    }

    setConfirmed(booking)
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(booking))
    } catch {
      // ignore storage quota issues
    }

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: SITE_CONFIG.web3formsAccessKey,
        from_name: 'Mustafa Göker Online Randevu',
        subject: `Yeni Randevu: ${code} — ${displayVehicleName} (${customerName.trim()})`,
        'Randevu Kodu': code,
        'Araç Marka / Model': `${displayVehicleName}${year ? ` (${year})` : ''}`,
        Plaka: plate.trim().toUpperCase() || 'Belirtilmedi',
        Kilometre: km.trim() ? `${km.trim()} km` : 'Belirtilmedi',
        'Talep Edilen Hizmetler': selectedServiceNames.join(', '),
        'Randevu Tarihi ve Saati': `${date} · ${time}`,
        'Müşteri Ad Soyad': customerName.trim(),
        Telefon: phone.trim(),
        'Şikayet / Özel Not': note.trim() || 'Belirtilmedi',
      }),
    })
      .then((res) => res.json())
      .then((data: { success?: boolean }) => {
        const nextStatus: SavedBooking['emailStatus'] = data?.success ? 'sent' : 'failed'
        setConfirmed((prev) => {
          if (!prev || prev.code !== code) return prev
          const updated: SavedBooking = { ...prev, emailStatus: nextStatus }
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
          } catch {
            // ignore
          }
          return updated
        })
      })
      .catch(() => {
        setConfirmed((prev) => {
          if (!prev || prev.code !== code) return prev
          const updated: SavedBooking = { ...prev, emailStatus: 'failed' }
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
          } catch {
            // ignore
          }
          return updated
        })
      })
  }

  const handleCopySummary = async () => {
    const text = formatSummaryText(confirmed)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable
    }
  }

  const waHref = buildWhatsAppUrl(formatSummaryText(confirmed))
  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Online Randevu Talebi${confirmed?.code ? ` (${confirmed.code})` : ''} — ${confirmed?.model ?? displayVehicleName}`
  )}&body=${encodeURIComponent(formatSummaryText(confirmed))}`
  const summaryVehicle = confirmed ? confirmed.model : displayVehicleName
  const summaryYear = confirmed ? confirmed.year : year
  const summaryPlate = confirmed ? confirmed.plate : plate.trim()
  const summaryKm = confirmed ? confirmed.km : km.trim()
  const summaryDate = confirmed ? confirmed.date : date
  const summaryTime = confirmed ? confirmed.time : time || 'Saat seçin'
  const summaryServices = confirmed ? confirmed.services : selectedServiceNames
  const currentModelList = BRAND_MODEL_OPTIONS[brand] ?? AUDI_MODELS
  const selectedDayMeta = serviceDays.find((d) => d.iso === date)
  const allDaySlots = useMemo(() => getSlotsForDate(date), [date])
  const slotGroups = useMemo(() => groupSlotsByPeriod(allDaySlots), [allDaySlots])

  return (
    <section
      ref={sectionRef}
      id="randevu"
      className={`bg-[#FFFFFF] text-[#0A0A0A] ${embeddedInPage ? 'py-14 sm:py-20' : 'py-20 sm:py-24'}`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Form Column */}
          <div className="audi-card p-6 sm:p-9 lg:col-span-7">
            {confirmed ? (
              <div className="py-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1.5 text-xs font-medium text-emerald-600 shadow-[inset_0_0_0_1px_rgba(16,185,129,0.35)]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Randevu Talebiniz Alındı
                  </span>
                  {confirmed.emailStatus === 'sending' && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] px-3 py-1.5 text-xs text-[#0A0A0A]/70 shadow-[inset_0_0_0_1px_#E4E6EB]">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Servise iletiliyor...
                    </span>
                  )}
                  {confirmed.emailStatus === 'sent' && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB]">
                      <MailCheck className="h-3.5 w-3.5 text-emerald-600" />
                      Servis danışmanına iletildi
                    </span>
                  )}
                  {confirmed.emailStatus === 'failed' && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 shadow-[inset_0_0_0_1px_rgba(217,119,6,0.3)]">
                      E-posta iletilemedi · Lütfen WhatsApp’tan onaylayın
                    </span>
                  )}
                </div>

                <h2 className="mt-5 font-display text-2xl font-normal text-[#0A0A0A] sm:text-3xl">
                  Teşekkürler, <span className="font-medium">{confirmed.customerName}</span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]/70">
                  Servis danışmanımız en kısa sürede sizi arayarak saatinizi teyit edecektir.
                  Dilerseniz aşağıdaki butonla randevu özetinizi WhatsApp üzerinden doğrudan iletebilirsiniz.
                </p>

                <div className="audi-surface mt-6 p-6">
                  <div className="flex items-center justify-between border-b border-[#E4E6EB] pb-3.5">
                    <span className="font-mono text-xs text-[#0A0A0A]/55">RANDEVU KODU</span>
                    <span className="font-mono text-sm font-semibold text-[#BB0A30]">
                      {confirmed.code}
                    </span>
                  </div>
                  <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#0A0A0A]/55">Araç</dt>
                      <dd className="mt-0.5 font-medium text-[#0A0A0A]">
                        {confirmed.model} {confirmed.year ? `(${confirmed.year})` : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#0A0A0A]/55">Tarih &amp; Saat</dt>
                      <dd className="mt-0.5 font-medium text-[#0A0A0A]">
                        {confirmed.date} · {confirmed.time}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#0A0A0A]/55">Seçilen İşlemler</dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {confirmed.services.map((s) => (
                          <span
                            key={s}
                            className="rounded-full bg-[#F6F7F9] px-3 py-1 text-xs font-normal text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB]"
                          >
                            {s}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="audi-btn-call flex-1"
                  >
                    <MessageCircle className="h-4 w-4 text-white" />
                    <span>WhatsApp’tan Onayla</span>
                  </a>
                  {confirmed.emailStatus === 'failed' && (
                    <a
                      href={mailtoHref}
                      className="audi-btn-secondary"
                    >
                      <MailCheck className="h-4 w-4" />
                      <span>E-Posta ile Gönder</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    className="audi-btn-secondary cursor-pointer"
                  >
                    Yeni Randevu
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* 1. Vehicle Details */}
                <div>
                  <div className="mb-4 flex items-center gap-2.5 text-sm font-medium text-[#0A0A0A]">
                    <Car className="h-4 w-4 text-[#0A0A0A]/55" />
                    <span>Araç Bilgileri</span>
                  </div>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {SITE_CONFIG.supportedBrands.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => handleBrandChange(b)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-xs font-normal transition-colors ${
                          brand === b
                            ? 'bg-[#0A0A0A] text-white'
                            : 'bg-[#FFFFFF] text-[#0A0A0A]/70 shadow-[inset_0_0_0_1px_#E4E6EB] hover:bg-[#F6F7F9] hover:text-[#0A0A0A]'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-model" className="mb-1.5 block text-xs text-[#0A0A0A]/70">
                        Model
                      </label>
                      <select
                        id="booking-model"
                        name="model"
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        className="w-full rounded-xl bg-[#FFFFFF] px-3.5 py-3 text-sm text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] focus:shadow-[inset_0_0_0_1px_#0A0A0A] focus:outline-none"
                      >
                        {currentModelList.map((m) => (
                          <option key={m} value={m} className="bg-[#FFFFFF] text-[#0A0A0A]">
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="booking-year" className="mb-1.5 block text-xs text-[#0A0A0A]/70">
                        Model Yılı
                      </label>
                      <input
                        id="booking-year"
                        name="year"
                        type="number"
                        min={1998}
                        max={2027}
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        placeholder="Örn: 2022"
                        className="w-full rounded-xl bg-[#FFFFFF] px-3.5 py-3 text-sm text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] placeholder:text-[#0A0A0A]/40 focus:shadow-[inset_0_0_0_1px_#0A0A0A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-plate" className="mb-1.5 block text-xs text-[#0A0A0A]/70">
                        Plaka <span className="text-[#0A0A0A]/45">(Opsiyonel)</span>
                      </label>
                      <input
                        id="booking-plate"
                        name="plate"
                        type="text"
                        value={plate}
                        onChange={(e) => setPlate(e.target.value.toUpperCase())}
                        placeholder="34 ABC 123"
                        className="w-full rounded-xl bg-[#FFFFFF] px-3.5 py-3 font-mono text-sm uppercase tracking-wider text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] placeholder:text-[#0A0A0A]/40 focus:shadow-[inset_0_0_0_1px_#0A0A0A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="booking-km" className="mb-1.5 block text-xs text-[#0A0A0A]/70">
                        Güncel KM <span className="text-[#0A0A0A]/45">(Opsiyonel)</span>
                      </label>
                      <input
                        id="booking-km"
                        name="km"
                        type="text"
                        value={km}
                        onChange={(e) => setKm(e.target.value)}
                        placeholder="Örn: 75.000"
                        className="w-full rounded-xl bg-[#FFFFFF] px-3.5 py-3 font-mono text-sm text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] placeholder:text-[#0A0A0A]/40 focus:shadow-[inset_0_0_0_1px_#0A0A0A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Services */}
                <div className="border-t border-[#E4E6EB] pt-7">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-sm font-medium text-[#0A0A0A]">
                      <Wrench className="h-4 w-4 text-[#0A0A0A]/55" />
                      <span>Talep Edilen İşlemler</span>
                    </div>
                    <span className="text-xs text-[#0A0A0A]/55">Birden fazla seçebilirsiniz</span>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {SERVICES.map((srv) => {
                      const active = selectedServices.includes(srv.id)
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => toggleService(srv.id)}
                          className={`flex cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-xs font-normal transition-colors ${
                            active
                              ? 'bg-[#0A0A0A] text-white'
                              : 'bg-[#FFFFFF] text-[#0A0A0A]/85 shadow-[inset_0_0_0_1px_#E4E6EB] hover:bg-[#F6F7F9]'
                          }`}
                        >
                          <span>{srv.shortTitle}</span>
                          <span
                            className={`flex h-4.5 w-4.5 items-center justify-center rounded-full ${
                              active
                                ? 'bg-[#BB0A30] text-white'
                                : 'bg-transparent shadow-[inset_0_0_0_1px_#E4E6EB]'
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 3. Date & Time */}
                <div className="border-t border-[#E4E6EB] pt-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-sm font-medium text-[#0A0A0A]">
                      <Calendar className="h-4 w-4 text-[#0A0A0A]/55" />
                      <span>Tarih ve Saat Tercihi</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {liveSyncActive && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-medium text-emerald-700 shadow-[inset_0_0_0_1px_rgba(16,185,129,0.28)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Canlı Müsaitlik
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-[#0A0A0A]/55">
                        Her 30 dk · 1 araçlık yer ·{' '}
                        {selectedDayMeta?.isSaturday ? 'Cmt 08:30–20:00' : 'Hafta içi 08:30–22:00'}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {serviceDays.map((d) => {
                      const active = date === d.iso
                      const availCount = getAvailableSlotsForDate(d.iso, bookedSlots).length
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          onClick={() => setDate(d.iso)}
                          className={`cursor-pointer rounded-2xl px-2 py-2.5 text-center transition-colors ${
                            active
                              ? 'bg-[#0A0A0A] text-white'
                              : 'bg-[#FFFFFF] text-[#0A0A0A]/75 shadow-[inset_0_0_0_1px_#E4E6EB] hover:bg-[#F6F7F9] hover:text-[#0A0A0A]'
                          }`}
                        >
                          <div className={`font-mono text-[10px] uppercase ${active ? 'text-white/75' : 'text-[#0A0A0A]/50'}`}>
                            {d.dayShort}
                          </div>
                          <div className="mt-0.5 text-xs font-medium">{d.label}</div>
                          <div
                            className={`mt-0.5 font-mono text-[10px] ${
                              active
                                ? 'text-white/75'
                                : availCount > 0
                                  ? 'text-emerald-700'
                                  : 'text-[#BB0A30]'
                            }`}
                          >
                            {availCount > 0 ? `${availCount} boş` : 'Dolu'}
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#0A0A0A]/60">
                    <span>Randevu saatinizi seçin (30 dakikalık dilimler)</span>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full border border-[#E4E6EB] bg-white" />
                        Müsait
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#0A0A0A]" />
                        Seçili
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full border border-[#E4E6EB] bg-[#F1F2F5]" />
                        Dolu / Kapalı
                      </span>
                    </div>
                  </div>

                  {availableSlots.length === 0 ? (
                    <div className="mt-3 rounded-2xl bg-[#F6F7F9] px-4 py-3 text-xs text-[#0A0A0A]/70 shadow-[inset_0_0_0_1px_#E4E6EB]">
                      Bu tarih için müsait randevu saati kalmadı. Lütfen başka bir gün seçin.
                    </div>
                  ) : (
                    <div className="mt-3 space-y-4">
                      {slotGroups.map((group) => (
                        <div key={group.id}>
                          <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-[#0A0A0A]/50">
                            {group.label}
                          </div>
                          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                            {group.slots.map((slot) => {
                              const booked = isSlotBooked(bookedSlots, date, slot)
                              const past = !booked && isSlotInPast(date, slot)
                              const disabled = booked || past
                              const active = !disabled && time === slot
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  disabled={disabled}
                                  aria-disabled={disabled}
                                  onClick={() => {
                                    if (!disabled) setTime(slot)
                                  }}
                                  className={`inline-flex items-center justify-center gap-1 rounded-full px-1.5 py-2.5 font-mono text-[11px] font-medium transition-colors sm:px-2 sm:text-xs ${
                                    active
                                      ? 'cursor-pointer bg-[#0A0A0A] text-white'
                                      : booked
                                        ? 'cursor-not-allowed bg-[#F3F4F6] text-[#0A0A0A]/35 shadow-[inset_0_0_0_1px_#E4E6EB]'
                                        : past
                                          ? 'cursor-not-allowed bg-[#FAFAFB] text-[#0A0A0A]/30 shadow-[inset_0_0_0_1px_#ECEEF2]'
                                          : 'cursor-pointer bg-[#FFFFFF] text-[#0A0A0A]/85 shadow-[inset_0_0_0_1px_#E4E6EB] hover:bg-[#F6F7F9] hover:shadow-[inset_0_0_0_1px_#0A0A0A]/40'
                                  }`}
                                >
                                  {booked ? (
                                    <>
                                      <Lock className="h-3 w-3 shrink-0" />
                                      <span className="line-through">{slot}</span>
                                      <span className="font-sans text-[10px] font-medium text-[#BB0A30]/75">
                                        Dolu
                                      </span>
                                    </>
                                  ) : past ? (
                                    <>
                                      <Clock className="h-3 w-3 shrink-0 opacity-45" />
                                      <span>{slot}</span>
                                      <span className="font-sans text-[10px] font-normal text-[#0A0A0A]/40">
                                        Geçti
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <Clock className="h-3 w-3 shrink-0 opacity-70" />
                                      <span>{slot}</span>
                                    </>
                                  )}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 4. Contact */}
                <div className="border-t border-[#E4E6EB] pt-7">
                  <div className="mb-4 flex items-center gap-2.5 text-sm font-medium text-[#0A0A0A]">
                    <User className="h-4 w-4 text-[#0A0A0A]/55" />
                    <span>İletişim Bilgileriniz</span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-name" className="mb-1.5 block text-xs text-[#0A0A0A]/70">
                        Ad Soyad *
                      </label>
                      <input
                        id="booking-name"
                        name="customerName"
                        type="text"
                        autoComplete="name"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Adınız Soyadınız"
                        className="w-full rounded-xl bg-[#FFFFFF] px-3.5 py-3 text-sm text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] placeholder:text-[#0A0A0A]/40 focus:shadow-[inset_0_0_0_1px_#0A0A0A] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-phone" className="mb-1.5 block text-xs text-[#0A0A0A]/70">
                        Telefon *
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="05XX XXX XX XX"
                        className="w-full rounded-xl bg-[#FFFFFF] px-3.5 py-3 font-mono text-sm text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] placeholder:text-[#0A0A0A]/40 focus:shadow-[inset_0_0_0_1px_#0A0A0A] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="booking-note" className="mb-1.5 block text-xs text-[#0A0A0A]/70">
                        Şikayet / Not <span className="text-[#0A0A0A]/45">(Opsiyonel)</span>
                      </label>
                      <textarea
                        id="booking-note"
                        name="note"
                        rows={2}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Aracınızdaki belirti veya özel isteğinizi kısaca yazabilirsiniz..."
                        className="w-full rounded-xl bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB] placeholder:text-[#0A0A0A]/40 focus:shadow-[inset_0_0_0_1px_#0A0A0A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700 shadow-[inset_0_0_0_1px_rgba(225,29,72,0.25)]">
                    {error}
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    disabled={!time || submitting}
                    className="audi-btn-primary flex-1 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Müsaitlik Kontrol Ediliyor...</span>
                      </>
                    ) : (
                      <>
                        <span>Randevuyu Oluştur</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="audi-btn-secondary"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    <span>WhatsApp ile Gönder</span>
                  </a>
                </div>

                <p className="text-[11px] text-[#0A0A0A]/55">
                  İletişim bilgileriniz yalnızca randevu planlaması için kullanılır.{' '}
                  <button
                    type="button"
                    onClick={() => setKvkkOpen(true)}
                    className="cursor-pointer font-medium text-[#0A0A0A] underline underline-offset-2"
                  >
                    KVKK Aydınlatma Metni
                  </button>
                </p>
              </form>
            )}
          </div>

          {/* Right Corporate Summary Card */}
          <div className="lg:col-span-5">
            <div className="audi-card sticky top-32 p-6 sm:p-7">
              <div className="border-b border-[#E4E6EB] pb-5">
                <BrandLogo variant="compact" />
                <div className="mt-4 font-display text-lg font-normal text-[#0A0A0A]">
                  Dijital Servis Kabul Özeti
                </div>
              </div>

              <div className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#0A0A0A]/65">Araç</span>
                  <span className="font-medium text-[#0A0A0A]">
                    {summaryVehicle} {summaryYear ? `(${summaryYear})` : ''}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#0A0A0A]/65">Plaka</span>
                  <span className="font-mono text-xs font-medium text-[#0A0A0A]">
                    {summaryPlate || 'Belirtilmedi'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#0A0A0A]/65">Kilometre</span>
                  <span className="font-mono text-xs font-medium text-[#0A0A0A]">
                    {summaryKm ? `${summaryKm} km` : 'Belirtilmedi'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#0A0A0A]/65">Tarih / Saat</span>
                  <span className="font-mono text-xs font-semibold text-[#BB0A30]">
                    {summaryDate} · {summaryTime}
                  </span>
                </div>

                <div className="border-t border-[#E4E6EB] pt-4">
                  <div className="text-xs font-medium text-[#0A0A0A]/65">Seçilen İşlemler</div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {summaryServices.map((name) => (
                      <span
                        key={name}
                        className="rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-normal text-[#0A0A0A] shadow-[inset_0_0_0_1px_#E4E6EB]"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[#E4E6EB] pt-5">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="audi-btn-call w-full"
                >
                  <MessageCircle className="h-4 w-4 text-white" />
                  <span>Özeti WhatsApp’tan Gönder</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="audi-btn-secondary w-full cursor-pointer !min-h-[40px] !py-2 text-xs"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{copied ? 'Özet Kopyalandı' : 'Özeti Kopyala'}</span>
                </button>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#0A0A0A]/55">
                Ücretsiz ODIS arıza tespiti ve ön kontrol sonrası yazılı fiyat teklifi sunulur.
                Onayınız olmadan hiçbir işlem yapılmaz.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* KVKK Modal */}
      {kvkkOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setKvkkOpen(false)}
        >
          <div
            className="audi-card w-full max-w-lg p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E4E6EB] pb-3.5">
              <div className="flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
                <Shield className="h-4 w-4 text-[#BB0A30]" />
                <span>KVKK Aydınlatma Metni</span>
              </div>
              <button
                type="button"
                onClick={() => setKvkkOpen(false)}
                className="cursor-pointer rounded-full p-1.5 text-[#0A0A0A]/60 hover:bg-[#F6F7F9] hover:text-[#0A0A0A]"
                aria-label="Kapat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#0A0A0A]/75">
              <p>
                <strong className="text-[#0A0A0A]">{SITE_CONFIG.brandFullName}</strong> olarak 6698 sayılı Kişisel Verilerin
                Korunması Kanunu (KVKK) kapsamında paylaştığınız ad-soyad, telefon, plaka ve araç
                bilgilerinizi yalnızca randevu planlamak, fiyat teklifi sunmak ve servis sürecini
                yürütmek amacıyla işlemekteyiz.
              </p>
              <p>
                Bilgileriniz hiçbir üçüncü kişi veya reklam şirketiyle paylaşılmaz. Talepleriniz için{' '}
                <a href={SITE_CONFIG.emailHref} className="font-medium text-[#0A0A0A] underline">
                  {SITE_CONFIG.email}
                </a>{' '}
                adresinden ulaşabilirsiniz.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setKvkkOpen(false)}
              className="audi-btn-primary mt-5 w-full cursor-pointer !min-h-[40px] !py-2 text-xs"
            >
              Kapat
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
