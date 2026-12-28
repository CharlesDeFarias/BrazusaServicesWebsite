import { ImageResponse } from 'next/og'
import { heroCopy, zyonContact } from '@/lib/copy/zyon-pro/content'

// Link-preview card for texts and emails. Leads mostly get this page as a link
// Charles sends, so the preview is the first thing they see. Built by Next's
// own next/og at request time: no image file to keep in sync with the copy.
export const alt = 'Zyon Pro Services, commercial cleaning in Greater Boston. Free on-site estimate: 617-308-4448.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// ImageResponse renders outside the browser and cannot read CSS variables, so
// the zy- token values are repeated here. Keep in step with globals.css.
// v2 (12/28) warm palette: ink is the paper base, chalk the shop-green text.
const ink = '#F6F0E4' /* --color-zy-ink */
const chalk = '#1F3A2E' /* --color-zy-chalk */
const fog = '#5B665F' /* --color-zy-fog */
const signal = '#A63D22' /* --color-zy-signal */

export default function ZyonOpenGraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: ink, color: chalk, padding: 72 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, fontSize: 40, fontWeight: 800 }}>
          <span>ZYON PRO</span>
          <span style={{ color: signal, fontSize: 24, letterSpacing: 6 }}>SERVICES</span>
        </div>
        <div style={{ display: 'flex', marginTop: 56, fontSize: 76, fontWeight: 800, lineHeight: 1.02, maxWidth: 1000 }}>
          {heroCopy.headline}
        </div>
        <div style={{ display: 'flex', marginTop: 'auto', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <span style={{ fontSize: 28, color: fog }}>Commercial cleaning {'\u00B7'} Greater Boston</span>
          <span style={{ fontSize: 56, fontWeight: 800, color: signal }}>{zyonContact.phoneDisplay}</span>
        </div>
        <div style={{ display: 'flex', position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: signal }} />
      </div>
    ),
    size,
  )
}
