import type { JSX } from 'react'
import ZyonSiteHeader from '@/components/zyon/ZyonSiteHeader'
import ZyonHero from '@/components/zyon/ZyonHero'
import ZyonServices from '@/components/zyon/ZyonServices'
import ZyonSchedules from '@/components/zyon/ZyonSchedules'
import HowItWorks from '@/components/zyon/HowItWorks'
import ZyonAbout from '@/components/zyon/ZyonAbout'
import ZyonServiceArea from '@/components/zyon/ZyonServiceArea'
import ZyonFaq from '@/components/zyon/ZyonFaq'
import QuoteRequestForm from '@/components/zyon/QuoteRequestForm'
import ZyonFooter from '@/components/zyon/ZyonFooter'
import StickyCallBar from '@/components/zyon/StickyCallBar'
import { serializeZyonStructuredData } from '@/lib/copy/zyon-pro/structured-data'

// Zyon Pro Services at brazusa.com/zyon (contactzyon.com and zyonservices.com
// redirect here). Lead page, company first: what we clean, how often, how it
// works, who we are, then the free-estimate form. Section order follows the
// questions a facilities manager asks, in the order they ask them.
export default function ZyonPage(): JSX.Element {
  return (
    <>
      {/* schema.org LocalBusiness for search engines; built from the page copy, no address */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeZyonStructuredData() }} />
      <ZyonSiteHeader />
      <main className="min-h-screen">
        <ZyonHero />
        <ZyonServices />
        <ZyonSchedules />
        <HowItWorks />
        <ZyonAbout />
        <ZyonServiceArea />
        <ZyonFaq />
        <QuoteRequestForm />
      </main>
      <ZyonFooter />
      <StickyCallBar />
    </>
  )
}
