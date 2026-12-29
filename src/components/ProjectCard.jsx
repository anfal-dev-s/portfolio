import { ExternalLink } from './ui'
import { Image as ImageIcon } from 'lucide-react'
import { siteUrl } from '../utils/navigation'

export default function ProjectCard({ name, problem, solution, tech, repo, demo, image, number }) {
  return (
    <article className="project-card flex flex-col overflow-hidden rounded-2xl border border-line bg-surface/70 transition duration-300 hover:-translate-y-1 hover:border-accent/70">
      <div className="project-preview relative aspect-[16/10] overflow-hidden border-b border-line">
        {image ? (
          <img src={siteUrl(image)} alt={`${name} project screenshot`} loading="lazy" className="h-full w-full object-contain bg-surface transition-transform duration-500" />
        ) : (
          <div role="img" aria-label={`${name} preview image placeholder`} className="project-placeholder flex h-full flex-col items-center justify-center gap-3 text-center">
            <ImageIcon size={28} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
            <span className="text-sm font-medium text-white/80">{name} preview</span>
            <span className="text-xs text-muted">Add image in src/data/content.js</span>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full border border-line/80 bg-bg/80 px-3 py-1 text-xs font-semibold text-muted backdrop-blur">{String(number).padStart(2, '0')}</span>
      </div>
      <div className="flex grow flex-col p-6 sm:p-7">
        <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
        <p className="mt-4 text-sm leading-6 text-muted">{problem}</p>
        <p className="mt-3 grow leading-7">{solution}</p>
        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2 text-sm">
          {tech.map(t => <li key={t} className="rounded-lg border border-line bg-bg/60 px-3 py-1.5 text-xs font-medium text-accent">{t}</li>)}
        </ul>
        {(repo || demo) && (
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4">
            {repo && <ExternalLink href={repo}>Source code</ExternalLink>}
            {demo && <ExternalLink href={demo}>Live demo</ExternalLink>}
          </div>
        )}
      </div>
    </article>
  )
}
