import { ImageResponse } from 'next/og'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

export const previewSize = { width: 1200, height: 630 }

// ImageResponse cannot read CSS variables. Keep in step with the bh- tokens in globals.css.
const yellow = '#FFC727'
const navy = '#0A1F33'

/** The picture shown when the link is sent on WhatsApp or by text. */
export function hubPreviewCard(copy: HubCopy): ImageResponse {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: yellow, color: navy, padding: 64 }}>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
          {[...(copy.hero.scenes[0]?.lines ?? []), copy.hero.lastLine].map((line) => <span key={line}>{line}</span>)}
        </div>
        <div style={{ display: 'flex', fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>Brazusa</div>
      </div>
    ),
    previewSize,
  )
}
