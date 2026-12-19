import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Photo } from './Photo'
import { projectHref } from '@/data/projects'
import type { Project } from '@/data/projects'
import type { ReactNode } from 'react'

export function ProjectTeaser({ project, className = '', children }: { project: Project; className?: string; children?: ReactNode }) {
  return (
    <article className={`project-teaser ${className}`}>
      <Photo photo={project.photo} className="teaser-photo" sizes="(max-width: 700px) 100vw, (max-width: 1100px) 85vw, 50vw" />
      <div className="teaser-copy">
        <p className="eyebrow">{project.category}</p>
        <h3><Link href={projectHref(project)} tabIndex={0}>{project.name}</Link></h3>
        <p>{project.summary}</p>
        <div className="teaser-actions">
          <Link href={projectHref(project)} tabIndex={0} className="text-link" aria-label={`Read case study: ${project.name}`}>
            Read case study <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          {children}
        </div>
      </div>
    </article>
  )
}
