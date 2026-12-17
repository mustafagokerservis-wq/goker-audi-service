import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { BookingSection } from '../components/BookingSection'

export function BookingPage() {
  const [searchParams] = useSearchParams()
  const preselectedServiceId = searchParams.get('hizmet')
  const preselectedModel = searchParams.get('model')
  const preselectedBrand = searchParams.get('marka')
  const preselectedKm = searchParams.get('km')
  const preselectedNote = searchParams.get('not')

  return (
    <div className="bg-[#FFFFFF] text-[#0A0A0A]">
      <PageHeader
        eyebrow="Online Servis Randevusu"
        breadcrumbLabel="Online Randevu"
        title="60 Saniyede Servis Randevunuzu Oluşturun"
        description="Hafta içi 08:30–22:00, Cumartesi 08:30–20:00 hizmet veriyoruz (Pazar kapalı). Randevunuz doğrudan servis danışmanımıza iletilir; dilerseniz tek tıkla WhatsApp üzerinden de teyit alabilirsiniz."
      />
      <BookingSection
        preselectedServiceId={preselectedServiceId}
        preselectedBrand={preselectedBrand}
        preselectedModel={preselectedModel}
        preselectedKm={preselectedKm}
        preselectedNote={preselectedNote}
        embeddedInPage
      />
    </div>
  )
}
