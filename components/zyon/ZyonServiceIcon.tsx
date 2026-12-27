import type { JSX } from 'react'
import type { ZyonServiceIconName } from '@/lib/copy/zyon-pro/content'

// Line icons drawn for this page (no icon package): square caps and joins to
// match the condensed signage type. Decorative, so hidden from screen readers.
const iconPaths: Record<ZyonServiceIconName, JSX.Element> = {
  office: (
    <>
      <rect x="4" y="5" width="24" height="15" />
      <path d="M12 26h8M16 20v6" />
      <path d="M8 10h9M8 14h6" />
    </>
  ),
  building: (
    <>
      <path d="M6 28V4h14v24M20 12h6v16M3 28h26" />
      <path d="M10 9h2M14 9h2M10 14h2M14 14h2M10 19h2M14 19h2M12 28v-4h2v4" />
    </>
  ),
  event: (
    <>
      <rect x="4" y="7" width="24" height="20" />
      <path d="M4 13h24M10 4v6M22 4v6" />
      <path d="M16 16.5l1.3 2.7 3 .4-2.2 2 .6 3-2.7-1.5-2.7 1.5.6-3-2.2-2 3-.4z" />
    </>
  ),
  moveout: (
    <>
      <path d="M4 11l12-6 12 6v14l-12 6-12-6z" />
      <path d="M4 11l12 6 12-6M16 17v14" />
      <path d="M10 8l12 6" />
    </>
  ),
}

export default function ZyonServiceIcon({ name }: { name: ZyonServiceIconName }): JSX.Element {
  return (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  )
}
