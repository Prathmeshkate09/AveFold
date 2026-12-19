import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { findProject, projectHref, projects } from '@/data/projects'
import { Photo } from '@/components/Photo'
import { ProjectShowcase } from '@/components/ProjectShowcase'

interface Props { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug)
  if (!project) return { title: 'Project not found' }
  return {
    title: project.name,
    description: project.summary,
    openGraph: { title: project.name + ' | Prathmesh Kate', description: project.summary, type: 'article' },
  }
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug)
  if (!project) notFound()
  const index = projects.findIndex(candidate => candidate.slug === project.slug)
  const previous = projects[(index + projects.length - 1) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <article className={`case-page case-${project.slug}`}>
      <nav className="content-width breadcrumbs" aria-label="Breadcrumb">
        <Link href="/" tabIndex={0}>Home</Link><span aria-hidden="true">/</span>
        <Link href="/projects/" tabIndex={0}>Projects</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{project.name}</span>
      </nav>
      <header className="case-hero content-width">
        <div className="case-copy">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.name}</h1>
          <p className="case-title">{project.title}</p>
          <p className="case-summary">{project.summary}</p>
          <a className="button button-primary" href={project.repository} target="_blank" rel="noopener noreferrer" tabIndex={0}>
            View source on GitHub <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="case-status">{project.status}</p>
        </div>
        <Photo photo={project.photo} className="case-photo" sizes={project.slug === 'enterprise-changeops' ? '(max-width: 760px) 850px, 90vw' : '(max-width: 760px) 100vw, 65vw'} priority />
      </header>
      <div className="content-width case-body">
        <div className="case-narrative">
          <section><p className="eyebrow">The problem</p><h2>{project.problemTitle}</h2><p>{project.problem}</p></section>
          <section><p className="eyebrow">The approach</p><h2>{project.solutionTitle}</h2><p>{project.solution}</p></section>
        </div>

        <ProjectShowcase project={project} />

        <section className="case-features" aria-labelledby="features-title">
          <header><p className="eyebrow">Implementation</p><h2 id="features-title">Key capabilities.</h2></header>
          <div className="feature-list">
            {project.features.map(feature => (
              <div key={feature.title}><h3>{feature.title}</h3><p>{feature.detail}</p></div>
            ))}
          </div>
        </section>
        <section className="case-stack" aria-labelledby="stack-title">
          <h2 id="stack-title">Technology stack</h2>
          <ul>{project.stack.map(technology => <li key={technology}>{technology}</li>)}</ul>
        </section>
        <nav className="related-projects" aria-label="Related projects">
          <Link href={projectHref(previous)} tabIndex={0}><span><ArrowLeft size={17} aria-hidden="true" /> Previous project</span><strong>{previous.name}</strong></Link>
          <Link href={projectHref(next)} tabIndex={0}><span>Next project <ArrowRight size={17} aria-hidden="true" /></span><strong>{next.name}</strong></Link>
        </nav>
        <Link className="text-link back-projects" href="/projects/" tabIndex={0}><ArrowLeft size={17} aria-hidden="true" /> All projects</Link>
      </div>
    </article>
  )
}
