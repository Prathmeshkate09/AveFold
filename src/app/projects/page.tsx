import type { Metadata } from 'next'
import { Photo } from '@/components/Photo'
import { ProjectTeaser } from '@/components/ProjectTeaser'
import { photos } from '@/data/photos'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore Enterprise ChangeOps, ScamShield AI and CatalogBridge through detailed engineering case studies.',
}

export default function ProjectsPage() {
  return (
    <>
      <section className="content-width page-intro project-index-intro">
        <div>
          <h1>Projects.</h1>
        </div>
        <p>Explore the challenges, design decisions and implementation behind three software engineering projects.</p>
      </section>
      <Photo photo={photos.projects} className="index-panorama" sizes="100vw" priority />
      <section className="content-width project-index" aria-label="All projects">
        {projects.map((project, index) => (
          <ProjectTeaser key={project.slug} project={project} className={index % 2 ? 'index-teaser reverse' : 'index-teaser'} />
        ))}
      </section>
    </>
  )
}
