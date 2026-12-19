import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Photo } from '@/components/Photo'
import { photos } from '@/data/photos'
import { profile } from '@/data/profile'

export const metadata: Metadata = {
  title: 'About',
  description: 'About Prathmesh Kate, a 2026 Artificial Intelligence and Data Science graduate and software engineer.',
}

export default function AboutPage() {
  return (
    <div className="content-width about-page">
      <section className="about-intro">
        <div className="about-copy">
          <p className="eyebrow">About me</p>
          <h1>Prathmesh Kate.</h1>
          <p className="large-lede">I build reliable APIs and AI-enabled web apps.</p>
          <p>I’m an Artificial Intelligence and Data Science graduate with experience contributing to internal enterprise software. I enjoy understanding the problem behind a feature and building systems with clear boundaries, reliable data and testable behavior.</p>
          <Link href="/projects/" tabIndex={0} className="button button-primary">Explore my work <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <Photo photo={photos.about} className="about-photo" sizes="(max-width: 700px) 100vw, 40vw" priority />
      </section>
      <section className="about-experience">
        <div><p className="eyebrow">Experience & education</p><h2>My background.</h2></div>
        <div>
          <div className="experience-row">
            <span className="date-label">Apr–Sep 2026</span>
            <h3>Full Stack Developer Intern · thyssenkrupp</h3>
            <p>Contributed to project-management, site-management and CRM applications, including REST APIs, database migrations, authentication, secure file workflows and deployment support.</p>
          </div>
          <div className="experience-row">
            <span className="date-label">2026</span>
            <h3>B.E. · Artificial Intelligence and Data Science</h3>
            <p>Engineering education with an emphasis on AI, data and software development.</p>
          </div>
        </div>
      </section>
      <section className="about-skills">
        <h2>Core technical skills</h2>
        <ul>
          {profile.skills.map(skill => (
            <li key={skill}>
              <img width={26} height={26} src={`/icons/${skill.toLowerCase()}.svg`} alt="" />
              <strong>{skill}</strong>
              <span>{skill === 'Python' ? 'Backend engineering and automation' : skill === 'React' ? 'Component-based web interfaces' : 'Typed APIs and validation'}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
