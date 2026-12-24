import type { JSX } from 'react'
import ZyonHero from '@/components/zyon/ZyonHero'
import MeetJean from '@/components/zyon/MeetJean'
import ZyonServices from '@/components/zyon/ZyonServices'
import HowItWorks from '@/components/zyon/HowItWorks'
import BrazusaBackingAndServiceArea from '@/components/zyon/BrazusaBackingAndServiceArea'
import QuoteRequestForm from '@/components/zyon/QuoteRequestForm'
import ZyonFooter from '@/components/zyon/ZyonFooter'
import StickyCallBar from '@/components/zyon/StickyCallBar'

// Temporary home of Zyon Pro Services (Jean Farias) at brazusa.com/zyon.
// Lead generation page: every section ends in Jean's phone or the quote request form.
export default function ZyonPage(): JSX.Element {
  return (
    <main className="min-h-screen">
      <ZyonHero />
      <MeetJean />
      <ZyonServices />
      <HowItWorks />
      <BrazusaBackingAndServiceArea />
      <QuoteRequestForm />
      <ZyonFooter />
      <StickyCallBar />
    </main>
  )
}
