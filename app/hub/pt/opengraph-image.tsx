import type { ImageResponse } from 'next/og'
import { hubPreviewCard, previewSize } from '@/components/hub/hub-preview-card'
import { pt } from '@/lib/copy/brazusa-hub/pt'

export const alt = pt.meta.title
export const size = previewSize
export const contentType = 'image/png'

export default function HubPreviewImage(): ImageResponse {
  return hubPreviewCard(pt)
}
