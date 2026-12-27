import type { ImageResponse } from 'next/og'
import { hubPreviewCard, previewSize } from '@/components/hub/hub-preview-card'
import { en } from '@/lib/copy/brazusa-hub/en'

export const alt = en.meta.title
export const size = previewSize
export const contentType = 'image/png'

export default function HubPreviewImage(): ImageResponse {
  return hubPreviewCard(en)
}
