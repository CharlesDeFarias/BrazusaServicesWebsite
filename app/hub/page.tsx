import type { JSX } from 'react'
import HubPage from '@/components/hub/HubPage'
import { en } from '@/lib/copy/brazusa-hub/en'
import { hubMetadata } from '@/lib/copy/brazusa-hub/helpers/hub-metadata'

export const metadata = hubMetadata(en)

export default function HubEnglishPage(): JSX.Element {
  return <HubPage copy={en} homeHref="/hub" otherLanguageHref="/hub/pt" draft />
}
