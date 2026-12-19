import Link from 'next/link'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { photos } from '@/data/photos'
import { Photo } from '@/components/Photo'
import { ProjectTeaser } from '@/components/ProjectTeaser'
import { SaveContact } from '@/components/SaveContact'
import { FeaturedProject } from '@/components/FeaturedProject'
import { EmailLink } from '@/components/ContactActions'
import { ShareProfile } from '@/components/ShareProfile'

export default function HomePage() {
  return (
    <>
      <section className="home-hero photo-hero">
        <Photo photo={photos.home} className="hero-photo" sizes="(max-width: 760px) 850px, 100vw" priority />
        <div className="hero-scrim" />
        <div className="content-width hero-content">
          <p className="eyebrow hero-kicker">{profile.role}</p>
          <h1>{profile.firstName}<br />{profile.lastName}<span className="hero-period">.</span></h1>
          <p className="hero-bio">{profile.bio}</p>
          <ul aria-label="Technical skills" className="hero-skills">
            {profile.skills.map(skill => <li key={skill}>{skill}</li>)}
          </ul>
          <div className="button-row">
            <Link href="/projects/" tabIndex={0} className="button button-on-photo">Explore projects <ArrowRight size={18} aria-hidden="true" /></Link>
            <SaveContact profile={profile} />
          </div>
        </div>
        <a href="#selected-work" tabIndex={0} className="hero-scroll" aria-label="Scroll to selected work"><ArrowDown size={20} aria-hidden="true" /></a>
      </section>

      <section className="content-width selected-work" id="selected-work">
        <div className="section-intro">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h2>Selected work.</h2>
          </div>
          <p>Three projects spanning applied AI, enterprise workflows and backend data systems.</p>
        </div>
        <div className="home-projects">
          <ProjectTeaser project={projects[0]} className="teaser-featured" />
          <ProjectTeaser project={projects[1]}><FeaturedProject project={profile.featuredProject} compact /></ProjectTeaser>
          <ProjectTeaser project={projects[2]} />
        </div>
        <div className="section-end">
          <Link className="text-link" href="/projects/" tabIndex={0}>View all projects <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="home-contact">
        <div className="content-width home-contact-inner">
          <div>
            <p className="eyebrow">About me</p>
            <h2>Software engineering, with a focus on reliability.</h2>
          </div>
          <div>
            <p>I’m an Artificial Intelligence and Data Science graduate with full-stack internship experience on enterprise applications. My current work focuses on dependable APIs, applied AI workflows and consistent data.</p>
            <div className="button-row">
              <Link href="/about/" tabIndex={0} className="button button-primary">More about me <ArrowRight size={18} aria-hidden="true" /></Link>
              <EmailLink />
              <ShareProfile profile={profile} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
