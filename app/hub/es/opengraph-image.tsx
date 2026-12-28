import type { ImageResponse } from 'next/og'
import { hubPreviewCard, previewSize } from '@/components/hub/hub-preview-card'
import { es } from '@/lib/copy/brazusa-hub/es'

export const alt = es.meta.title
export const size = previewSize
export const contentType = 'image/png'

export default function HubPreviewImage(): ImageResponse {
  return hubPreviewCard(es)
}
