export interface CorporateReferenceLogo {
  id: string
  name: string
  sector: string
  logoSrc: string
  bgColor: string
  url?: string
  isDarkBg?: boolean
}

export const CORPORATE_REFERENCE_LOGOS: CorporateReferenceLogo[] = [
  {
    id: 'inisiyatif-celik',
    name: 'İnisiyatif Çelik Mobilya',
    sector: 'Çelik Mobilya Sistemleri',
    logoSrc: '/images/references/inisiyatif-celik.png',
    bgColor: '#000000',
    isDarkBg: true,
  },
  {
    id: 'yerli-kasap',
    name: 'Yerli Kasap · Kayanlar Et',
    sector: 'Gıda & Perakende',
    logoSrc: '/images/references/yerli-kasap.png',
    bgColor: '#EE1C25',
    isDarkBg: true,
  },
  {
    id: 'seherboy-tekstil',
    name: 'Seherboy Tekstil',
    sector: 'Tekstil & Boyama',
    logoSrc: '/images/references/seherboy-tekstil.png',
    bgColor: '#FFFFFF',
  },
  {
    id: 'universal-knives',
    name: 'Universal Industrial Knives',
    sector: 'Endüstriyel Kesici Takım',
    logoSrc: '/images/references/universal-knives.webp',
    bgColor: '#FFFFFF',
  },
  {
    id: 'akti-tarim',
    name: 'AKT · Aktı Tarım Ürünleri',
    sector: 'Tarım Ürünleri',
    logoSrc: '/images/references/akti-tarim.webp',
    bgColor: '#F5F5F1',
  },
  {
    id: 'cayli-yapi',
    name: 'Çaylı Yapı Dekorasyon',
    sector: 'Yapı & Dekorasyon',
    logoSrc: '/images/references/cayli-yapi.webp',
    bgColor: '#F7F6F2',
  },
  {
    id: 'neva-otomotiv',
    name: 'Neva Otomotiv',
    sector: 'Otomotiv',
    logoSrc: '/images/references/neva-otomotiv.svg',
    bgColor: '#000000',
    isDarkBg: true,
  },
  {
    id: 'akburo',
    name: 'Akbüro Ofis Mobilyaları',
    sector: 'Ofis Mobilyaları',
    logoSrc: '/images/references/akburo.webp',
    bgColor: '#FFFFFF',
  },
  {
    id: 'mirac-ambalaj',
    name: 'Miraç Ambalaj Group',
    sector: 'Ambalaj Sanayi',
    logoSrc: '/images/references/mirac-ambalaj.png',
    bgColor: '#FFFFFF',
    url: 'http://www.miracambalaj.com.tr/index.html',
  },
  {
    id: 'eryesil-gida',
    name: 'Eryeşil Gıda',
    sector: 'Gıda',
    logoSrc: '/images/references/eryesil-gida.png',
    bgColor: '#FFFFFF',
  },
]
