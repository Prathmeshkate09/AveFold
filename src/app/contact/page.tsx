import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { Photo } from '@/components/Photo'
import { photos } from '@/data/photos'
import { profile } from '@/data/profile'
import { ContactActions } from '@/components/ContactActions'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Prathmesh Kate, view professional profiles, save contact details or share the portfolio.',
}

export default function ContactPage() {
  return (
    <section className="content-width contact-page">
      <div className="contact-copy">
        <p className="eyebrow">Contact</p>
        <h1>Let’s connect.</h1>
        <p className="large-lede">Have a software engineering opportunity or a project to discuss?</p>
        <p className="contact-email">{profile.email}</p>
        <ContactActions />
        <div className="contact-social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" tabIndex={0}>
            <span><strong>GitHub</strong><small>Prathmeshkate09</small></span><ArrowUpRight aria-hidden="true" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={0}>
            <span><strong>LinkedIn</strong><small>{profile.firstName} {profile.lastName}</small></span><ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <Photo photo={photos.contact} className="contact-photo" sizes="(max-width: 700px) 100vw, 45vw" priority />
    </section>
  )
}
