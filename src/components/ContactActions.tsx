import { Mail, ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { SaveContact } from './SaveContact'
import { ShareProfile } from './ShareProfile'

export const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`

export function EmailLink({ className = 'button button-outline' }: { className?: string }) {
  return (
    <a className={className} href={gmailLink} target="_blank" rel="noopener noreferrer" tabIndex={0}
      title="Compose in Gmail (opens in a new tab)">
      <Mail size={18} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  )
}

export function ContactActions() {
  return (
    <div className="contact-actions">
      <EmailLink className="button button-primary" />
      <SaveContact profile={profile} />
      <ShareProfile profile={profile} />
    </div>
  )
}
