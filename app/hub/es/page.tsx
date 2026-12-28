import type { JSX } from 'react'
import HubPage from '@/components/hub/HubPage'
import { es } from '@/lib/copy/brazusa-hub/es'
import { hubMetadata } from '@/lib/copy/brazusa-hub/helpers/hub-metadata'

export const metadata = hubMetadata(es)

export default function HubSpanishPage(): JSX.Element {
  return <HubPage copy={es} base="/hub" draft />
}
