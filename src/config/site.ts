// Mustafa GÖKER Audi Service — Merkezi Site & İletişim Yapılandırması

export const SITE_CONFIG = {
  brandOwner: 'Mustafa',
  brandName: 'GÖKER',
  brandFullName: 'Mustafa GÖKER Audi Service',
  brandSub: 'AUDI SERVICE · VAG SPECIALIST',
  tagline: 'Özel Audi & VAG Grubu (Porsche · VW · Škoda · SEAT · Cupra) Bakım & ODIS Merkezi',
  phoneDisplay: '+90 (533) 132 95 72',
  phoneHref: 'tel:+905331329572',
  whatsappNumber: '905331329572',
  email: 'mustafagokerservis@gmail.com',
  emailHref: 'mailto:mustafagokerservis@gmail.com',
  web3formsAccessKey: 'd5caf562-b2d4-472a-ae9d-d74a6a6a4871',
  city: 'İstanbul',
  district: 'İkitelli OSB · Bağcılar Güngören Sanayi Sitesi',
  addressLine: 'İkitelli OSB, Bağcılar Güngören Sanayi Sitesi, 8. Blok No: 32, Başakşehir / İstanbul',
  coordinates: {
    lat: 41.0784018,
    lng: 28.8044626,
  },
  googleMapsTitle: 'MUSTAFA GÖKER VAG SERVİS VW Audi Servis',
  googleRating: '5,0',
  mapsProfileUrl: 'https://maps.app.goo.gl/PcuvHGwE4D4VQnQm9',
  mapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=41.0784018,28.8044626',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=41.0784018,28.8044626%20(MUSTAFA%20G%C3%96KER%20VAG%20SERV%C4%B0S)&t=&z=17&ie=UTF8&iwloc=B&output=embed',
  instagramHandle: '@mgokervagservis',
  instagramUrl: 'https://www.instagram.com/mgokervagservis/',
  supportedBrands: ['Audi', 'Porsche', 'Volkswagen', 'Škoda', 'SEAT', 'Cupra'],
  workingHours: [
    { day: 'Pazartesi – Cuma', hours: '08:30 – 22:00', open: true },
    { day: 'Cumartesi', hours: '08:30 – 20:00', open: true },
    { day: 'Pazar', hours: 'Kapalı', open: false },
  ],
  stats: [
    { value: '5,0 / 5 ★', label: 'Güncel Google Maps Değerlendirmeleri' },
    { value: 'Ücretsiz', label: 'ODIS Arıza Tespiti' },
    { value: '08:30 – 22:00', label: 'Hafta İçi Açık Servis' },
    { value: 'OE / OEM', label: 'Faturalı & Garantili Parça' },
  ],
} as const

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function isServiceOpenNow(): { isOpen: boolean; label: string } {
  const now = new Date()
  const day = now.getDay() // 0 = Pazar, 6 = Cumartesi
  const minutes = now.getHours() * 60 + now.getMinutes()

  if (day >= 1 && day <= 5) {
    const open = minutes >= 8 * 60 + 30 && minutes < 22 * 60
    return {
      isOpen: open,
      label: open ? 'Şu An Açık · 22:00’ye kadar' : 'Şu An Kapalı · Hafta İçi 08:30 – 22:00',
    }
  }

  if (day === 6) {
    const open = minutes >= 8 * 60 + 30 && minutes < 20 * 60
    return {
      isOpen: open,
      label: open ? 'Şu An Açık · 20:00’ye kadar' : 'Şu An Kapalı · Cumartesi 08:30 – 20:00',
    }
  }

  return {
    isOpen: false,
    label: 'Pazar Kapalı · Pzt 08:30’da Açılır',
  }
}
