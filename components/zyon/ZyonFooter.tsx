import type { JSX } from 'react'
import { footerCopy, navLinks, zyonContact } from '@/lib/copy/zyon-pro/content'
import ZyonWordmark from './ZyonWordmark'

export default function ZyonFooter(): JSX.Element {
  return (
    <footer className="bg-zy-ink border-t border-zy-steel pb-24 sm:pb-0">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] gap-10 text-sm">
        <div>
          <ZyonWordmark />
          <p className="mt-4 text-zy-fog max-w-xs leading-relaxed">{footerCopy.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="zy-focus inline-block py-2.5 text-zy-fog hover:text-zy-chalk transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-1">
          <a href={zyonContact.phoneHref} className="zy-focus block py-1.5 font-semibold text-zy-chalk hover:text-zy-signal transition-colors">
            {zyonContact.phoneDisplay}
          </a>
          <a href={zyonContact.emailHref} className="zy-focus block py-1.5 text-zy-fog hover:text-zy-chalk transition-colors break-all">
            {zyonContact.email}
          </a>
          <p className="py-1.5 text-zy-fog">{footerCopy.area}</p>
        </div>
      </div>
      <div className="border-t border-zy-steel">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:justify-between gap-2 text-xs text-zy-fog">
          <p>
            &copy; {new Date().getFullYear()} {zyonContact.legalName}
          </p>
          <p>{footerCopy.partner}</p>
        </div>
      </div>
    </footer>
  )
}
