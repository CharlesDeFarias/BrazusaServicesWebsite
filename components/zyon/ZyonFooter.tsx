import type { JSX } from 'react'
import { footerCopy, zyonContact } from '@/lib/copy/zyon-pro/content'
import ZyonWordmark from './ZyonWordmark'

export default function ZyonFooter(): JSX.Element {
  return (
    <footer className="bg-zy-ink border-t border-zy-steel pb-24 sm:pb-0">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 grid sm:grid-cols-3 gap-8 text-sm">
        <div>
          <ZyonWordmark />
          <p className="mt-3 text-zy-fog max-w-xs">{footerCopy.tagline}</p>
        </div>
        <div className="space-y-1.5">
          <p className="text-zy-chalk font-semibold">{zyonContact.ownerName}</p>
          <a href={zyonContact.phoneHref} className="zy-focus block py-1.5 text-zy-fog hover:text-zy-chalk transition-colors">
            {zyonContact.phoneDisplay}
          </a>
          <a href={zyonContact.emailHref} className="zy-focus block py-1.5 text-zy-fog hover:text-zy-chalk transition-colors break-all">
            {zyonContact.email}
          </a>
          <p className="text-zy-fog">{footerCopy.area}</p>
        </div>
        <div className="sm:text-right space-y-1.5 text-zy-fog">
          <p>{footerCopy.partner}</p>
          <p>
            &copy; {new Date().getFullYear()} {zyonContact.legalName}
          </p>
        </div>
      </div>
    </footer>
  )
}
