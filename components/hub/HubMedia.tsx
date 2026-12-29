import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { ListenIcon, PlayIcon } from './HubIcons'

/** Marked blanks for the explainer video and the spoken version of the page. Only the draft shows them. */
export default function HubMedia({ media }: Pick<HubCopy, 'media'>): JSX.Element {
  return (
    <section className="bh-section bh-media" aria-label={media.video}>
      <div className="bh-media-in">
        <div className="bh-blank bh-video"><PlayIcon /><b>{media.video}</b>{media.videoNote}</div>
        <div className="bh-blank bh-audio"><ListenIcon /><b>{media.title}</b>{media.audio}</div>
      </div>
    </section>
  )
}

/** Where one section's audio would sit, under its title. Nothing without a label. */
export function HubListen({ label }: { label?: string }): JSX.Element | null {
  return label ? <p className="bh-listen"><span><ListenIcon />{label}</span></p> : null
}
