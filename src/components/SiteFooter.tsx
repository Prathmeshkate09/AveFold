import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <div>
          <Link href="/" className="brand" tabIndex={0}><span className="brand-mark" aria-hidden="true">PK.</span> Prathmesh Kate</Link>
          <p>{profile.role}</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/projects/" tabIndex={0}>Projects</Link>
          <Link href="/about/" tabIndex={0}>About</Link>
          <Link href="/contact/" tabIndex={0}>Contact</Link>
        </nav>
        <div className="footer-social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" tabIndex={0}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={0}>LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="footer-bottom content-width">
        <span>© {new Date().getFullYear()} Prathmesh Kate</span>
        <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer" tabIndex={0}>Photography licensed through Pexels</a>
      </div>
    </footer>
  )
}
