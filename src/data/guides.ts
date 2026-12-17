export type GuideCategory = 'all' | 'sanziman' | 'motor' | 'aktarma'

export interface TechGuideItem {
  id: string
  title: string
  subtitle: string
  category: Exclude<GuideCategory, 'all'>
  categoryLabel: string
  brandTag: string
  image: string
  whatsappPrompt: string
}

export const GUIDE_CATEGORIES: { id: GuideCategory; label: string }[] = [
  { id: 'all', label: 'Tüm Rehberler' },
  { id: 'sanziman', label: 'Şanzımanlar' },
  { id: 'motor', label: 'Motor & Bakım' },
  { id: 'aktarma', label: 'Aktarma & Karşılaştırma' },
]

export const TECH_GUIDES: TechGuideItem[] = [
  // ŞANZIMANLAR (7)
  {
    id: 'audi-sanziman',
    title: 'Audi Şanzımanları',
    subtitle: 'S tronic · Tiptronic · Multitronic karşılaştırması',
    category: 'sanziman',
    categoryLabel: 'Şanzıman',
    brandTag: 'Audi',
    image: '/images/guides/audi-sanziman.jpg',
    whatsappPrompt: 'Merhaba, Audi şanzıman bakımı / ücretsiz arıza tespiti hakkında bilgi almak istiyorum.',
  },
  {
    id: 'audi-stronic-rehber',
    title: 'Audi S tronic Kısa Rehber',
    subtitle: 'İyi özellikler, kronik sorunlar ve bakım ipuçları',
    category: 'sanziman',
    categoryLabel: 'Şanzıman',
    brandTag: 'Audi S tronic',
    image: '/images/guides/audi-stronic-rehber.jpg',
    whatsappPrompt: 'Merhaba, Audi S tronic şanzıman bakımı veya kontrolü için bilgi almak istiyorum.',
  },
  {
    id: 'audi-stronic-sss',
    title: 'Audi S tronic Sıkça Sorulanlar',
    subtitle: 'S tronic vs DSG farkı, yağ bakımı ve arıza belirtileri',
    category: 'sanziman',
    categoryLabel: 'Şanzıman',
    brandTag: 'S tronic SSS',
    image: '/images/guides/audi-stronic-sss.jpg',
    whatsappPrompt: 'Merhaba, Audi S tronic şanzıman yağı ve arıza belirtileri hakkında danışmak istiyorum.',
  },
  {
    id: 'vw-sanziman',
    title: 'Volkswagen Şanzımanları',
    subtitle: 'DSG · Tiptronic · Manuel sürüş karakterleri',
    category: 'sanziman',
    categoryLabel: 'Şanzıman',
    brandTag: 'Volkswagen',
    image: '/images/guides/vw-sanziman.jpg',
    whatsappPrompt: 'Merhaba, Volkswagen DSG / Tiptronic şanzıman bakımı hakkında bilgi almak istiyorum.',
  },
  {
    id: 'dsg-rehber',
    title: 'DSG Şanzıman Kısa Rehber',
    subtitle: 'Mekatronik, kavrama ve yağ bakımı dikkat edilecekler',
    category: 'sanziman',
    categoryLabel: 'Şanzıman',
    brandTag: 'VAG · DSG',
    image: '/images/guides/dsg-rehber.jpg',
    whatsappPrompt: 'Merhaba, DSG şanzıman bakımı, mekatronik veya kavrama kontrolü için bilgi almak istiyorum.',
  },
  {
    id: 'vag-3-sanziman',
    title: 'VAG En Çok Tercih Edilen 3 Şanzıman',
    subtitle: 'VW DQ200 · Audi DL501 · Škoda/SEAT DQ381',
    category: 'sanziman',
    categoryLabel: 'Şanzıman',
    brandTag: 'DQ200 / DL501 / DQ381',
    image: '/images/guides/vag-3-sanziman.jpg',
    whatsappPrompt: 'Merhaba, aracımın DSG / S-Tronic şanzıman yağı ve bakımı için bilgi almak istiyorum.',
  },
  {
    id: 'porsche-sanziman',
    title: 'Porsche Şanzımanları',
    subtitle: 'PDK · Tiptronic · Manuel sürüş karakterleri',
    category: 'sanziman',
    categoryLabel: 'Şanzıman',
    brandTag: 'Porsche',
    image: '/images/guides/porsche-sanziman.jpg',
    whatsappPrompt: 'Merhaba, Porsche aracım için PDK / Tiptronic bakım ve servis bilgisi almak istiyorum.',
  },

  // MOTOR & BAKIM (4)
  {
    id: 'periyodik-bakim-rehber',
    title: 'Periyodik Bakım & Yağ Değişimi',
    subtitle: 'VAG grubu araçlarda doğru bilinenler ve onaylı yağ seçimi',
    category: 'motor',
    categoryLabel: 'Bakım',
    brandTag: 'VAG · 5W-30',
    image: '/images/guides/periyodik-bakim-rehber.jpg',
    whatsappPrompt: 'Merhaba, aracım için üretici onaylı yağ ve orijinal filtrelerle periyodik bakım fiyatı almak istiyorum.',
  },
  {
    id: 'audi-3-motor',
    title: 'Audi’de En Çok Tercih Edilen 3 Motor',
    subtitle: '1.6 TDI · 2.0 TDI · 1.4 TFSI servis rehberi',
    category: 'motor',
    categoryLabel: 'Motor',
    brandTag: 'Audi',
    image: '/images/guides/audi-3-motor.jpg',
    whatsappPrompt: 'Merhaba, Audi TDI / TFSI motor periyodik bakım veya mekanik kontrol için bilgi almak istiyorum.',
  },
  {
    id: 'seat-3-motor',
    title: 'SEAT’ta En Çok Tercih Edilen 3 Motor',
    subtitle: '1.0 EcoTSI · 1.5 EcoTSI · 1.6 TDI',
    category: 'motor',
    categoryLabel: 'Motor',
    brandTag: 'SEAT',
    image: '/images/guides/seat-3-motor.jpg',
    whatsappPrompt: 'Merhaba, SEAT aracım için periyodik bakım ve ücretsiz arıza tespiti hakkında bilgi almak istiyorum.',
  },
  {
    id: 'skoda-3-motor',
    title: 'Škoda’nın En Sağlam 3 Motoru',
    subtitle: '1.9 TDI · 1.6 MPI · 2.0 TDI CR',
    category: 'motor',
    categoryLabel: 'Motor',
    brandTag: 'Škoda',
    image: '/images/guides/skoda-3-motor.jpg',
    whatsappPrompt: 'Merhaba, Škoda aracım için motor bakım ve servis teklifi almak istiyorum.',
  },

  // AKTARMA & KARŞILAŞTIRMA (4)
  {
    id: 'a6-vs-e220d',
    title: 'Audi A6 quattro vs Mercedes E 220 d',
    subtitle: '2026 teknik veriler, quattro vs 4MATIC karşılaştırma',
    category: 'aktarma',
    categoryLabel: 'Karşılaştırma',
    brandTag: 'Audi A6',
    image: '/images/guides/a6-vs-e220d.jpg',
    whatsappPrompt: 'Merhaba, Audi A6 2.0 TDI quattro bakım ve kontrol bilgisi almak istiyorum.',
  },
  {
    id: 'passat-vs-superb',
    title: 'Passat vs Superb (2024)',
    subtitle: 'Aynı VAG altyapısı, 1.5 eTSI / TSI mHEV teknik karşılaştırma',
    category: 'aktarma',
    categoryLabel: 'Karşılaştırma',
    brandTag: 'VW vs Škoda',
    image: '/images/guides/passat-vs-superb.jpg',
    whatsappPrompt: 'Merhaba, 1.5 eTSI / TSI Mild-Hybrid aracım için servis ve bakım bilgisi almak istiyorum.',
  },
  {
    id: 'superb-4x4',
    title: 'Škoda Superb 2.0 TDI 4x4',
    subtitle: 'Aktarma organları, 7 ileri DSG ve 4x4 güç hattı şeması',
    category: 'aktarma',
    categoryLabel: 'Aktarma',
    brandTag: 'Škoda 4x4',
    image: '/images/guides/superb-4x4.jpg',
    whatsappPrompt: 'Merhaba, 4x4 / Haldex diferansiyel ve DSG bakımı hakkında bilgi almak istiyorum.',
  },
  {
    id: 'passat-dsg',
    title: 'VW Passat 2.0 TDI 150 PS DSG',
    subtitle: 'Önden çekiş güç hattı ve teknik aktarma analizi',
    category: 'aktarma',
    categoryLabel: 'Aktarma',
    brandTag: 'Volkswagen',
    image: '/images/guides/passat-dsg.jpg',
    whatsappPrompt: 'Merhaba, VW Passat 2.0 TDI DSG bakımı için fiyat ve randevu bilgisi almak istiyorum.',
  },
]
