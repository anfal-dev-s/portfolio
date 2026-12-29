import { useEffect, useState } from 'react'
import { CalendarDays, Download, GraduationCap, Image as ImageIcon, Mail, MapPin, Target, X } from 'lucide-react'
import Navbar from './components/Navbar'
import ProjectCard from './components/ProjectCard'
import BlogArticlePage from './components/blog/BlogArticlePage'
import BlogSection from './components/blog/BlogSection'
import SiteFooter from './components/SiteFooter'
import { ProfileLinks, Section } from './components/ui'
import { certificates, profile, projects, skills, travelPhotos } from './data/content'
import { siteUrl } from './utils/navigation'

const primary = 'ui-button ui-button-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'
const secondary = 'ui-button ui-button-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname)
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  useEffect(() => {
    const updatePath = () => setPathname(window.location.pathname)
    const restoreLocation = () => {
      updatePath()
      if (window.location.hash) {
        window.setTimeout(() => requestAnimationFrame(() => {
          document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' })
        }), 0)
      }
    }
    addEventListener('app:navigate', updatePath)
    addEventListener('popstate', restoreLocation)
    return () => {
      removeEventListener('app:navigate', updatePath)
      removeEventListener('popstate', restoreLocation)
    }
  }, [])

  useEffect(() => {
    if (!selectedCertificate) return undefined
    const closeOnEscape = event => event.key === 'Escape' && setSelectedCertificate(null)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      removeEventListener('keydown', closeOnEscape)
    }
  }, [selectedCertificate])

  const articleMatch = pathname.match(/(?:^|\/)blog\/([^/]+)\/?$/)
  if (articleMatch) return <BlogArticlePage slug={articleMatch[1]} />

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-accent focus:p-3 focus:text-bg">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="mx-auto w-full px-5 sm:px-8">
        <section id="home" className="hero-section relative isolate grid scroll-mt-24 items-center gap-10 py-16 sm:py-24 md:min-h-[680px] md:grid-cols-[1.08fr_0.92fr] md:py-24">
          <div className="relative z-10">
            <p className="hero-kicker mb-6 inline-flex items-center gap-2 px-4 py-2 text-sm">
              <span className="h-2 w-2 rounded-full bg-[#DDD9C9]" aria-hidden="true" />
              Computer Science student · Biskra, Algeria
            </p>
            <h1 className="hero-title max-w-3xl text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.25rem]">Hi, I’m <span>Anfal.</span></h1>
            <p className="hero-copy mt-6 max-w-xl text-lg leading-8">A Computer Science student in Biskra, Algeria, interested in web development and interactive applications. Here’s a selection of what I’ve been building.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className={primary}>Explore my projects <span aria-hidden="true">↓</span></a>
              <a href="#contact" className={secondary}>Let’s talk</a>
            </div>
            <div className="hero-metrics mt-8" aria-label="Portfolio highlights">
              <div>
                <strong>{projects.length}</strong>
                <span>Featured projects</span>
              </div>
              <div>
                <strong>{certificates.length}</strong>
                <span>Certificates</span>
              </div>
              <div>
                <strong>2027</strong>
                <span>Graduation year</span>
              </div>
            </div>
          </div>
          <aside aria-label="Development illustration" className="hero-visual relative mx-auto w-full max-w-[500px]">
            <div className="hero-visual-orbit" aria-hidden="true" />
            <div className="hero-code-stack" aria-hidden="true">
              <div className="hero-code-card hero-code-card-back">
                <span>&lt;/&gt;</span>
              </div>
              <div className="hero-code-card hero-code-card-main">
                <div className="hero-code-toolbar"><i /><i /><i /></div>
                <div className="hero-code-lines">
                  <span /><span /><span /><span />
                </div>
              </div>
              <div className="hero-code-chip hero-code-chip-one">{'{ }'}</div>
              <div className="hero-code-chip hero-code-chip-two">01</div>
            </div>
          </aside>
        </section>

        <Section id="about" title="A little about me" description="The person behind the projects, and the skills I’m developing along the way.">
          <div className="about-grid">
            <article className="about-profile-card">
              <div className="about-profile-heading">
                <img className="about-logo" src={siteUrl('logo.png')} alt="Anfal Saidi logo" />
                <div>
                  <p className="about-eyebrow">Computer Science Student</p>
                  <h3>Building with curiosity.</h3>
                </div>
              </div>

              <p className="about-summary">
                I study Computer Science at Mohamed Khider University of Biskra, with graduation expected in 2027.
              </p>
              <p className="about-summary-secondary">
                I enjoy turning ideas into useful web experiences and interactive applications, while developing a strong foundation in software engineering and problem solving.
              </p>

              <dl className="about-meta-grid">
                <div>
                  <dt><MapPin size={16} aria-hidden="true" />Location</dt>
                  <dd>Biskra, Algeria</dd>
                </div>
                <div>
                  <dt><GraduationCap size={16} aria-hidden="true" />University</dt>
                  <dd>Mohamed Khider</dd>
                </div>
                <div>
                  <dt><CalendarDays size={16} aria-hidden="true" />Graduation</dt>
                  <dd>2027</dd>
                </div>
              </dl>

              <div className="about-focus">
                <Target size={19} aria-hidden="true" />
                <div>
                  <p>Current focus</p>
                  <span>Web development · UI/UX · Interactive systems</span>
                </div>
              </div>

              <a href={siteUrl(profile.cv)} download className={`${primary} about-cv-link`}>
                <Download size={18} aria-hidden="true" />Download my CV
              </a>
            </article>

            <article className="about-skills-card">
              <div className="about-skills-heading">
                <div>
                  <p className="about-eyebrow">Technical profile</p>
                  <h3>Skills I work with</h3>
                </div>
                <span>6 areas</span>
              </div>
              <dl className="about-skills-grid">
                {skills.map(([group, items]) => (
                  <div className="about-skill-group" key={group}>
                    <dt>{group}</dt>
                    <dd>
                      {items.map(item => <span className="about-skill-tag" key={item}>{item}</span>)}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </Section>

        <Section id="projects" title="Selected projects" description="A few things I’ve made while learning, experimenting, and solving problems.">
          <div className="grid gap-6 md:grid-cols-2">{projects.map((p, index) => <ProjectCard key={p.name} number={index + 1} {...p} />)}</div>
        </Section>

        <Section id="blog" title="Beyond the Code" description="More than code. A journey of learning, creating, and exploring technology.">
          <BlogSection />
        </Section>

        <Section id="photos" title="Photos taken during recent trips" description="A small collection of moments captured along the way.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {travelPhotos.map((photo, index) => (
              <figure key={photo.id} className="group overflow-hidden rounded-2xl border border-line bg-surface/70 transition-colors hover:border-accent/70">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {photo.image ? (
                    <img src={siteUrl(photo.image)} alt={photo.alt || `Photo from a recent trip ${index + 1}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div role="img" aria-label={`Travel photo ${index + 1} placeholder`} className="project-placeholder flex h-full flex-col items-center justify-center gap-3 text-center">
                      <ImageIcon size={28} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
                      <span className="text-sm font-medium text-white/80">Travel photo {String(index + 1).padStart(2, '0')}</span>
                      <span className="text-xs text-muted">Add image in src/data/content.js</span>
                    </div>
                  )}
                </div>
                {photo.caption && <figcaption className="px-4 py-3 text-sm text-muted">{photo.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </Section>

        <Section id="certificates" title="Certificates" description="Courses and learning achievements that have strengthened my skills.">
          <div className="certificate-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map(certificate => (
              <article key={certificate.id} className="certificate-card group overflow-hidden rounded-2xl border border-line bg-surface/70 transition duration-300 hover:-translate-y-1 hover:border-accent/70">
                <button
                  type="button"
                  className="certificate-preview block w-full overflow-hidden border-b border-line bg-white text-left"
                  onClick={() => setSelectedCertificate(certificate)}
                  aria-label={`View ${certificate.title} certificate`}
                >
                  <img
                    src={siteUrl(certificate.image)}
                    alt={certificate.alt}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">{certificate.issuer}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{certificate.title}</h3>
                  <time className="mt-3 block text-sm text-muted" dateTime={certificate.date}>
                    {new Intl.DateTimeFormat('en', { dateStyle: 'long' }).format(new Date(`${certificate.date}T12:00:00`))}
                  </time>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Have something in mind?" description="For internships, collaborations, or a friendly hello, my inbox is open.">
          <div className="contact-panel rounded-2xl border border-line p-6 sm:p-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Get in touch</p>
              <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">I’d love to hear about opportunities to learn, contribute, and build thoughtful digital products.</p>
              <a href={`mailto:${profile.email}`} className={`${primary} mt-7 max-w-full break-all py-3`}><Mail size={18} className="shrink-0" aria-hidden="true" />{profile.email}</a>
            </div>
            <div className="mt-8 border-t border-line pt-6 sm:mt-0 sm:border-l sm:border-t-0 sm:pl-10 sm:pt-0">
              <p className="mb-3 text-sm text-muted">Find me online</p>
              <ProfileLinks />
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
      {selectedCertificate && (
        <div
          className="certificate-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCertificate.title} certificate`}
          onMouseDown={event => event.target === event.currentTarget && setSelectedCertificate(null)}
        >
          <div className="certificate-modal-panel">
            <div className="certificate-modal-header">
              <div>
                <p>{selectedCertificate.issuer}</p>
                <h2>{selectedCertificate.title}</h2>
              </div>
              <button type="button" onClick={() => setSelectedCertificate(null)} aria-label="Close certificate preview">
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <img src={siteUrl(selectedCertificate.image)} alt={selectedCertificate.alt} />
            <a href={siteUrl(selectedCertificate.image)} download className={`${secondary} certificate-download`}>
              <Download size={18} aria-hidden="true" />Download certificate
            </a>
          </div>
        </div>
      )}
    </>
  )
}
