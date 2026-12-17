import { WEEKDAY_TIME_SLOTS } from '../lib/bookingSlots'

export interface ServiceItem {
  id: string
  title: string
  shortTitle: string
  description: string
  highlights: string[]
  duration: string
  tag: string
  iconName: 'wrench' | 'cog' | 'cpu' | 'flame' | 'disc' | 'shield'
}

export interface AudiSeries {
  id: string
  name: string
  models: string[]
  summary: string
  focusPoints: string[]
  defaultModel: string
}

export interface ProcessStep {
  title: string
  description: string
}

export interface GoogleReviewItem {
  name: string
  rating: number
  date: string
  serviceTag: string
  quote: string
}

export interface ReferenceItem {
  title: string
  sector: string
  scope: string
}

export interface FaqItem {
  question: string
  answer: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'periyodik-bakim',
    title: 'Periyodik Bakım & Yağ Servisi',
    shortTitle: 'Periyodik Bakım',
    description:
      'VW 504.00 / 507.00 ve 508.00 / 509.00 onaylı LongLife motor yağları, orijinal filtre setleri ve 12 maddelik güvenlik kontrolü ile fabrika standartlarında bakım.',
    highlights: ['Orijinal / OEM Filtre Seti', 'VW Onaylı LongLife Yağ', 'Dijital Servis Sıfırlama'],
    duration: '1.5 – 2 Saat',
    tag: 'En Çok Tercih Edilen',
    iconName: 'wrench',
  },
  {
    id: 'stronic-sanziman',
    title: 'S-Tronic & DSG Şanzıman',
    shortTitle: 'S-Tronic / DSG Şanzıman',
    description:
      'DL501, DL382, DQ200, DQ250/DQ381 çift kavrama ve ZF 8 ileri Tiptronic şanzımanlarda yağ değişimi, mekatronik kart/basınç tüpü onarımı, kavrama-volan yenileme ve ODIS temel ayar.',
    highlights: ['60.000 km Yağ & Filtre', 'Mekatronik, Kavrama & Volan', 'ODIS Temel Ayar & Test'],
    duration: '3 – 6 Saat',
    tag: 'Uzmanlık Alanı',
    iconName: 'cog',
  },
  {
    id: 'odis-diyagnostik',
    title: 'Ücretsiz ODIS Arıza Tespiti & Kodlama',
    shortTitle: 'Ücretsiz Arıza Tespiti',
    description:
      'Orijinal ODIS yazılımı ile tüm kontrol ünitelerinde ücretsiz arıza tespiti, liftte fiziki kontrol, beyin adaptasyonları ve sistem kalibrasyonu.',
    highlights: ['Ücretsiz Arıza Tespiti', 'Fabrika Seviyesi ODIS Tarama', 'Onarım Zorunluluğu Yok'],
    duration: '30 – 45 Dk · Ücretsiz',
    tag: 'ÜCRETSİZ',
    iconName: 'cpu',
  },
  {
    id: 'motor-mekanik',
    title: 'Motor Mekanik & TFSI / TDI Revizyon',
    shortTitle: 'Motor & Mekanik',
    description:
      'Triger zincir ve kayış setleri, devirdaim, turbo revizyonu, enjektör bakımı, yağ eksiltme çözümleri ve soğutma sistemi onarımlarında garantili işçilik.',
    highlights: ['Triger Zincir & Kayış Seti', 'Turbo & Enjektör Bakımı', 'TFSI / TDI Onarım'],
    duration: 'İşleme Göre',
    tag: 'Garantili İşçilik',
    iconName: 'flame',
  },
  {
    id: 'fren-suspansiyon',
    title: 'Fren, Süspansiyon & Quattro Alt Takım',
    shortTitle: 'Fren & Alt Takım',
    description:
      'Orijinal ve performans serisi disk/balata değişimi, adaptif hava süspansiyon onarımı, Quattro diferansiyel yağı ve sessiz alt takım yenileme.',
    highlights: ['ATE / Brembo & Orijinal Fren', 'Air Suspension & Amortisör', 'Quattro & Haldex Bakımı'],
    duration: '2 – 4 Saat',
    tag: 'Güvenlik',
    iconName: 'disc',
  },
  {
    id: 'ekspertiz-klima',
    title: 'Klima, Elektrik & Uzun Yol Check-Up',
    shortTitle: 'Klima & Elektrik',
    description:
      'Klima gazı ve kompresör bakımı, AGM/EFB akü değişimi ve kodlama, elektrik tesisatı arızaları ve seyahat öncesi kapsamlı kontrol.',
    highlights: ['R134a / R1234yf Klima', 'Varta AGM Akü & Kodlama', 'Elektrik Tesisatı Onarımı'],
    duration: '1 – 2 Saat',
    tag: 'Hızlı İşlem',
    iconName: 'shield',
  },
]

export const AUDI_SERIES: AudiSeries[] = [
  {
    id: 'a-serisi',
    name: 'A Serisi',
    models: ['A1', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'],
    summary:
      'Günlük sürüşten makam sınıfına kadar tüm A Serisi sedan, Sportback ve Avant modellerinde TFSI/TDI motor ve S-Tronic şanzıman uzmanlığı.',
    focusPoints: [
      '1.4 / 1.5 / 2.0 TFSI ve 1.6 / 2.0 / 3.0 TDI periyodik bakım',
      'S-Tronic kavrama, volan ve mekatronik revizyonu',
      'Devirdaim, termostat ve soğutma sistemi koruyucu bakımları',
      'Çok kollu ön takım sessizlik ve salıncak revizyonları',
    ],
    defaultModel: 'Audi A4',
  },
  {
    id: 'q-serisi',
    name: 'Q Serisi SUV',
    models: ['Q2', 'Q3', 'Q5', 'Q7', 'Q8'],
    summary:
      'Quattro çekiş sistemi, adaptif hava süspansiyon ve yüksek torklu SUV aktarma organlarına özel hassas bakım ve onarım çözümleri.',
    focusPoints: [
      'Quattro diferansiyel, transfer kutusu ve Haldex yağ servisi',
      'Adaptif Air Suspension körük, kompresör ve seviye kalibrasyonu',
      'Ağır SUV fren disk/balata ve hidrolik sistem yenileme',
      'AdBlue / DPF sensör ve emisyon sistemi ODIS çözümleri',
    ],
    defaultModel: 'Audi Q5',
  },
  {
    id: 's-rs-serisi',
    name: 'S & RS Performans',
    models: ['S3', 'S4', 'S5', 'RS3', 'RS4', 'RS5', 'RS6', 'RS7', 'RS Q8', 'TT / R8'],
    summary:
      'Yüksek ısı ve güç altında çalışan performans motorları, karbon seramik frenler ve sportif aktarma organları için titiz mühendislik.',
    focusPoints: [
      'Yüksek performanslı motor yağı, buji ve ateşleme bobini servisi',
      'Spor / seramik fren sistemi ve yüksek kaynama noktalı hidrolik',
      'Intercooler, turbo basıncı ve veri log analizi (ODIS)',
      'Sıklaştırılmış performans bakım periyot takibi',
    ],
    defaultModel: 'Audi S3 / RS',
  },
  {
    id: 'etron-hibrit',
    name: 'e-tron & Mild-Hybrid',
    models: ['Q4 e-tron', 'Q8 e-tron', 'e-tron GT', '48V MHEV'],
    summary:
      'Yeni nesil 48V Mild-Hybrid (BSG alternatör) ve tam elektrikli Audi modellerinde yüksek voltaj güvenliğiyle yazılım, fren ve yürüyen aksam bakımı.',
    focusPoints: [
      '48V Mild-Hybrid sistem teşhisi, alternatör ve batarya kontrolleri',
      'Yüksek voltaj güvenlik protokolüne uygun termal & sıvı bakımı',
      'Rejeneratif fren sistemi ve süspansiyon geometrisi kontrolü',
      'ODIS yazılım güncellemeleri ve sürüş asistanı kalibrasyonu',
    ],
    defaultModel: 'Audi e-tron / MHEV',
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Online Randevu & Hızlı Kabul',
    description:
      'Web veya WhatsApp üzerinden araç bilgilerinizi iletin; servis girişinde beklemeden aracınız hemen işleme alınsın.',
  },
  {
    title: 'Ücretsiz ODIS & Fiziki Kontrol',
    description:
      'Aracınız liftte incelenir, ODIS cihazıyla tüm elektronik modüller taranır ve gerçek ihtiyaçlar fotoğrafla belgelenir.',
  },
  {
    title: 'Net Fiyat Teklifi & Onay',
    description:
      'Parça ve işçilik kalemleri işlem öncesinde net şekilde onayınıza sunulur. Onayınız olmadan hiçbir ek işlem yapılmaz.',
  },
  {
    title: 'Test Sürüşü & Güvenli Teslim',
    description:
      'Çıkan eski parçalar gösterilir, kalite kontrol ve yol testi tamamlanarak aracınız faturalı şekilde teslim edilir.',
  },
]

// Google Haritalar (MUSTAFA GÖKER VAG SERVİS VW Audi Servis) gerçek müşteri yorumları
export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    name: 'Abdullah Solhan',
    rating: 5,
    date: '5 gün önce',
    serviceTag: 'Audi · Volan & Arıza Tespiti',
    quote:
      'Audi aracımda titreme ve silkeleme problemi ile gittiğim 2 usta da motor rektefiye ve yüksek ücretler çıkardı. Sağolsun Yusuf usta arızayı nokta atışı tespit yaptı. Volan değişti sorunum çözüldü.',
  },
  {
    name: 'Furkan İlçek',
    rating: 5,
    date: '1 hafta önce',
    serviceTag: 'Cupra Formentor · Periyodik Bakım',
    quote:
      'Formentor aracımın periyodik bakımını yaptırdım. Yetkili servisten farksız bir hizmet ve maddi açıdan çok daha uygun. Arkadaşlar çok güler yüzlü ve kendi araçlarıymış gibi ilgililerdi, kesinlikle bundan sonra tercih edeceğim ilk yer burası.',
  },
  {
    name: 'Berk Özkan',
    rating: 5,
    date: '4 hafta önce',
    serviceTag: 'Genel Servis & Kurumsallık',
    quote:
      'İşini bu kadar dürüst, profesyonel ve ince işçilikle yapan usta bulmak piyasada mucize gibi! Aracımı gözüm kapalı teslim ettiğim tek adres; arıza tespitinden teslimat anına kadar tam bir kurumsallık. Emeğinize, kalitenize sağlık!',
  },
  {
    name: 'Furkan',
    rating: 5,
    date: '2 hafta önce',
    serviceTag: 'Audi A5 1.8 TFSI · Mekanik & Elektrik',
    quote:
      'Aracım A5 1.8 TFSI, İstanbul üzerinde her türlü Audi aracına bakan ustaya sordum kaputu açan 200 bin bırak ve git dedi. Buraya geldim, arızamı uygun fiyata sorunsuz bir şekilde çözdüler. Harici elektrik tesisatını da düzeltmişler, bunun için ekstra ücret talep edilmedi. İl dışından geldim, ustaların eline koluna sağlık.',
  },
  {
    name: 'Yiğit Dervişoğlu',
    rating: 5,
    date: '1 hafta önce',
    serviceTag: 'VW Passat B8 · Şanzıman Tamiri',
    quote:
      'Gayet güzel ilgilendiler. Passat B8 aracımda çözülemeyen arızayı çözdüler, çok yardımcı oldular. Fiyatları da uygundu, gayet memnunum, tavsiye ederim.',
  },
  {
    name: 'Emircan Avcı',
    rating: 5,
    date: '1 hafta önce',
    serviceTag: 'Periyodik Bakım · Castrol & OEM Filtre',
    quote:
      'Tavsiye üzerine gittim, bakım yaptırdım. Castrol yağ ile kaliteli filtre kullandılar. Kaliteli malzeme, makul fiyat. Genç ustalar yorum hak ediyorlar, ellerine sağlık çok teşekkür.',
  },
  {
    name: 'Doğukan Evmez',
    rating: 5,
    date: '2 hafta önce',
    serviceTag: 'Audi A4 · Arıza Tespiti & Bakım',
    quote:
      'Sanayide böyle esnaflarla karşılaşmak artık çok zor, elinize sağlık. Audi A4 aracımın arızasını direkt tespit ettiler, Allah razı olsun.',
  },
  {
    name: 'Ebubekir Delen',
    rating: 5,
    date: '2 hafta önce',
    serviceTag: 'Şeffaf Servis Süreci',
    quote:
      'Aracımı gönül rahatlığıyla teslim ediyorum; gösterilen ilgi ve özenden çok memnun kaldım. Yapılması gerekenleri ve yapılabilecekleri detaylıca açıklıyorlar; ekip elinden gelenin en iyisini yapıyor. Kesinlikle tavsiye ederim.',
  },
]

export const CORPORATE_REFERENCES: ReferenceItem[] = [
  {
    title: 'İkitelli OSB Kurumsal Şirket Filoları',
    sector: 'Sanayi & Üretim Firmaları',
    scope: 'Audi, Volkswagen ve Škoda yönetici/saha araçlarında faturalı periyodik bakım ve öncelikli servis kabulü.',
  },
  {
    title: 'Yönetici & Makam Araçları Bakım Programı',
    sector: 'A6 · A8 · Q7 · Q8 · Passat · Superb',
    scope: 'Aynı gün hızlı bakım, ODIS yazılım kontrolü, orijinal parça ve kayıtlı servis geçmişi takibi.',
  },
  {
    title: 'İl Dışından Gelen VAG Kullanıcıları',
    sector: 'Kocaeli · Tekirdağ · Bursa · Sakarya',
    scope: 'Özellikle S-Tronic / DSG şanzıman ve çözülemeyen arızalar için randevulu aynı gün tespit ve çözüm.',
  },
  {
    title: 'Bireysel VAG Grubu Araç Sahipleri',
    sector: '5,0 / 5 Google Memnuniyeti',
    scope: 'Güncel Google Maps değerlendirmelerinde 5 üzerinden 5 yıldız: şeffaf fiyat, nokta atışı tespit ve dürüst işçilik referansı.',
  },
]

export const FAQS: FaqItem[] = [
  {
    question: 'Arıza tespiti gerçekten ücretsiz mi, onarım yaptırmak zorunlu mu?',
    answer:
      'Evet. Aracınızın ODIS bilgisayarlı beyin taraması ve liftte temel fiziki arıza tespiti tamamen ücretsizdir. Onarım yaptırma zorunluluğu olmadan arızanın gerçek kaynağını ve net fiyat teklifini öğrenebilirsiniz.',
  },
  {
    question: 'Kullandığınız yedek parçalar orijinal mi ve garantili mi?',
    answer:
      'Tüm bakım ve onarımlarda Audi/VAG Orijinal (OE) veya fabrikanın ilk montaj tedarikçisi (OEM — Bosch, Castrol, Liqui Moly, Mann-Filter, Schaeffler/LuK/INA, Sachs, ATE, Brembo, Lemförder) parçalar kullanılır. Tüm işçilik ve parçalar faturalı olarak garanti kapsamındadır.',
  },
  {
    question: 'S-Tronic / DSG şanzıman yağı kaç kilometrede değişmelidir?',
    answer:
      'Islak kavrama S-Tronic ve DSG (DL501, DL382, DQ250, DQ381) şanzımanlarda üretici tavsiyesi her 60.000 km’de bir orijinal şanzıman yağı ve filtresinin yenilenmesidir. Düzenli bakım mekatronik ve kavrama ömrünü ciddi şekilde uzatır.',
  },
  {
    question: 'Aracımı getirdiğimde sürpriz maliyetle karşılaşır mıyım?',
    answer:
      'Hayır. Servis kabulü sonrası ODIS ve fiziki kontrol yapılır, kalem kalem net fiyat teklifi paylaşılır. Yalnızca sizin onay verdiğiniz işlemler uygulanır ve çıkan eski parçalar teslimatta gösterilir.',
  },
  {
    question: 'Randevusuz gelirsem işlem yaptırabilir miyim?',
    answer:
      'Acil arıza durumlarında yardımcı oluyoruz. Ancak periyodik bakım ve şanzıman işlemleri için online randevu veya WhatsApp üzerinden saat ayırtmanız beklemeden hizmet almanızı sağlar.',
  },
]

export const AUDI_MODELS = [
  'Audi A1',
  'Audi A3',
  'Audi A4',
  'Audi A5',
  'Audi A6',
  'Audi A7',
  'Audi A8',
  'Audi Q2',
  'Audi Q3',
  'Audi Q5',
  'Audi Q7',
  'Audi Q8',
  'Audi S3 / RS',
  'Audi TT / R8',
  'Audi e-tron / MHEV',
  'Diğer Audi Modeli',
] as const

export const TIME_SLOTS = WEEKDAY_TIME_SLOTS
