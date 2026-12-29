import { profile } from '../data/content'
import { ProfileLinks } from './ui'
import RouteLink from './RouteLink'
import { siteUrl } from '../utils/navigation'

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}. Built with care.</p>
        <div className="flex flex-wrap items-center gap-6">
          <ProfileLinks />
          <RouteLink to={siteUrl('#home')} className="transition-colors hover:text-accent">Back to top ↑</RouteLink>
        </div>
      </div>
    </footer>
  )
}
