import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../data/content'
import RouteLink from './RouteLink'
import { siteUrl } from '../utils/navigation'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const isArticleRoute = () => /(?:^|\/)blog\/[^/]+\/?$/.test(window.location.pathname)
  const [active, setActive] = useState(isArticleRoute() ? 'blog' : 'home')
  useEffect(() => {
    const close = e => e.key === 'Escape' && setOpen(false)
    const sectionIds = new Set(nav.map(([id]) => id))
    const sections = Array.from(document.querySelectorAll('main section[id]'))
      .filter(section => sectionIds.has(section.id))
    const updateActiveSection = () => {
      if (isArticleRoute()) {
        setActive('blog')
        return
      }
      let current = 'home'
      for (const section of sections) {
        if (section.getBoundingClientRect().top > 150) break
        current = section.id
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 && sections.length) {
        current = sections[sections.length - 1].id
      }
      setActive(current)
    }
    addEventListener('keydown', close)
    addEventListener('scroll', updateActiveSection, { passive: true })
    addEventListener('hashchange', updateActiveSection)
    updateActiveSection()
    return () => {
      removeEventListener('keydown', close)
      removeEventListener('scroll', updateActiveSection)
      removeEventListener('hashchange', updateActiveSection)
    }
  }, [])
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-xl">
      <nav aria-label="Main" className="header-nav-inner mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3 sm:px-8">
        <RouteLink to={siteUrl('#home')} onClick={() => setActive('home')} className="flex min-h-11 items-center gap-3 font-semibold">
          <img src={siteUrl('logo.png')} alt="" className="h-9 w-auto" />{profile.name}
        </RouteLink>
        <button type="button" className="rounded-xl border border-line p-2.5 transition-colors hover:border-accent md:hidden" aria-expanded={open} aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div id="menu" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-3 md:flex md:w-auto md:flex-row md:items-center md:gap-10 md:pt-0`}>
          <ul className="flex flex-col md:flex-row md:gap-2">
            {nav.map(([id, label]) => {
              const href = id === 'cv'
                ? siteUrl('cv.html')
                : isArticleRoute() ? siteUrl(`#${id}`) : `#${id}`
              const isActive = id !== 'cv' && active === id
              const className = `nav-link relative flex min-h-11 items-center rounded-lg px-3 text-sm transition-colors hover:bg-surface hover:text-white md:hover:bg-transparent ${isActive ? 'bg-accent/10 font-semibold text-accent md:bg-transparent' : 'text-muted'}`
              const linkProps = {
                'aria-current': isActive ? 'location' : undefined,
                className,
                onClick: () => { setOpen(false); if (id !== 'cv') setActive(id) },
              }

              return (
                <li key={id}>
                  {id === 'cv'
                    ? <a href={href} {...linkProps}>{label}</a>
                    : <RouteLink to={href} {...linkProps}>{label}</RouteLink>}
                </li>
              )
            })}
          </ul>
        </div>
      </nav>
    </header>
  )
}
