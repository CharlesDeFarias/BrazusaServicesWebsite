import type { JSX } from 'react'
import HubPage from '@/components/hub/HubPage'
import { pt } from '@/lib/copy/brazusa-hub/pt'
import { hubMetadata } from '@/lib/copy/brazusa-hub/helpers/hub-metadata'

export const metadata = hubMetadata(pt)

export default function HubPortuguesePage(): JSX.Element {
  return <HubPage copy={pt} homeHref="/hub/pt" otherLanguageHref="/hub" draft />
}
