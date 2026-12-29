import { profile } from '../data/content'

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M12 .7A11.3 11.3 0 0 0 8.43 22.72c.57.1.78-.24.78-.54v-2.09c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.69.08-.69 1.15.08 1.75 1.18 1.75 1.18 1.02 1.74 2.67 1.24 3.32.95.1-.74.4-1.24.72-1.52-2.54-.29-5.21-1.27-5.21-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.12 1.17A10.8 10.8 0 0 1 12 6.04c.97 0 1.94.13 2.85.38 2.16-1.48 3.12-1.17 3.12-1.17.62 1.57.23 2.73.11 3.02.73.8 1.18 1.82 1.18 3.07 0 4.39-2.68 5.36-5.23 5.65.41.35.78 1.05.78 2.12v3.15c0 .3.21.65.79.54A11.3 11.3 0 0 0 12 .7Z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M5.32 7.65H1.45V22h3.87V7.65ZM3.39 2A2.25 2.25 0 1 0 3.4 6.5 2.25 2.25 0 0 0 3.39 2ZM22.55 13.85c0-4.32-2.31-6.32-5.38-6.32a5.22 5.22 0 0 0-4.21 2.32V7.65H9.1V22h3.86v-7.1c0-1.87.36-3.68 2.67-3.68 2.28 0 2.31 2.13 2.31 3.8V22h3.87l.74-8.15Z" />
  </svg>
)

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
  </svg>
)

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="m22.05 2.95-19.15 7.4c-1.3.51-1.29 1.24-.24 1.56l4.92 1.54 1.9 5.82c.23.64.12.89.79.89.52 0 .75-.24 1.04-.52l2.4-2.34 4.99 3.68c.92.5 1.58.24 1.81-.85L23.4 4.4c.34-1.35-.52-1.97-1.35-1.45ZM8.32 13.12l10.85-6.84c.54-.33 1.05-.15.64.22l-8.93 8.6-.34 3.3-2.22-5.28Z" />
  </svg>
)

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.45L3 20l.98-4.75A8.5 8.5 0 1 1 20.5 11.6Z" />
    <path d="M8.25 7.9c.2-.45.45-.46.72-.47h.6c.19 0 .42.07.53.36l.8 1.94c.1.23.08.45-.06.64l-.58.73c-.16.19-.13.38-.02.57.5.84 1.22 1.55 2.06 2.04.2.12.39.14.57-.04l.8-.77c.19-.18.39-.2.63-.1l1.8.85c.25.12.4.18.46.32.07.14.07.83-.25 1.43-.32.6-1.22 1.06-1.7 1.12-.43.05-.98.08-1.58-.11-.36-.12-.82-.27-1.42-.53-2.5-1.08-4.12-3.62-4.24-3.79-.12-.17-1.02-1.35-1.02-2.57 0-1.22.64-1.81.87-2.06Z" />
  </svg>
)

const socialIcons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
  Telegram: TelegramIcon,
  WhatsApp: WhatsAppIcon,
}

export const ExternalLink = ({ href, children, iconOnly = false }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={iconOnly
      ? 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent'
      : 'inline-flex min-h-11 items-center gap-1 text-muted transition-colors hover:text-accent'}
    aria-label={typeof children === 'string' ? `${children} (opens in a new tab)` : undefined}
  >
    {children}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
)
export const ProfileLinks = () => (
  <ul className="flex gap-3">
    {profile.links.map(link => {
      const Icon = socialIcons[link.label]
      return (
        <li key={link.label}>
          <ExternalLink href={link.url} iconOnly>
            {Icon ? <Icon size={20} strokeWidth={1.8} aria-hidden="true" /> : link.label}
            <span className="sr-only">{link.label}</span>
          </ExternalLink>
        </li>
      )
    })}
  </ul>
)
export const Section = ({ id, title, description, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="portfolio-section scroll-mt-24 py-20 md:py-24">
    <div className="section-heading mb-10 max-w-3xl">
      <p className="section-index" aria-hidden="true">{String(['home', 'about', 'projects', 'blog', 'photos', 'certificates', 'contact'].indexOf(id) + 1).padStart(2, '0')}</p>
      <h2 id={`${id}-title`} className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {description && <p className="mt-3 leading-7">{description}</p>}
    </div>
    {children}
  </section>
)
