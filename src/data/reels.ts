export interface WorkshopReel {
  id: string
  tag: string
  title: string
  poster: string
  videoSrc: string
  duration: string
  whatsappPrompt: string
}

export const WORKSHOP_REELS: WorkshopReel[] = [
  {
    id: 'reel-1',
    tag: 'Yusuf Usta',
    title: 'Alman Grubu Bakım & Doğru Parça Seçimi',
    poster: '/videos/reels/reel-1-poster.jpg',
    videoSrc: '/videos/reels/reel-1.mp4',
    duration: '0:47',
    whatsappPrompt: 'Merhaba Mustafa Göker Özel Servis, periyodik bakım ve parça seçimi hakkında bilgi almak istiyorum.',
  },
  {
    id: 'reel-2',
    tag: 'Sürüş & Kontrol',
    title: 'Volkswagen Yol Testi & Dinamik Kontrol',
    poster: '/videos/reels/reel-2-poster.jpg',
    videoSrc: '/videos/reels/reel-2.mp4',
    duration: '1:17',
    whatsappPrompt: 'Merhaba Mustafa Göker Özel Servis, aracımın arıza ve yol testi kontrolü için randevu almak istiyorum.',
  },
  {
    id: 'reel-3',
    tag: 'Atölyeden',
    title: 'İkitelli OSB Servisimizde Günlük İşlemler',
    poster: '/videos/reels/reel-3-poster.jpg',
    videoSrc: '/videos/reels/reel-3.mp4',
    duration: '1:17',
    whatsappPrompt: 'Merhaba Mustafa Göker Özel Servis, servisiniz ve müsaitlik durumunuz hakkında bilgi almak istiyorum.',
  },
]
