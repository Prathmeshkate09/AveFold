'use client'

import { useRef, useState } from 'react'
import { Check, Copy, Share2, X } from 'lucide-react'
import type { Profile } from '@/data/profile'
import { Button } from '@/components/ui/button'

export function ShareProfile({ profile }: { profile: Profile }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const linkField = useRef<HTMLInputElement>(null)
  const [feedback, setFeedback] = useState('')
  const [copyPending, setCopyPending] = useState(false)
  const [sharePending, setSharePending] = useState(false)
  const [profileUrl, setProfileUrl] = useState('')
  const [canShare, setCanShare] = useState(false)
  const name = profile.firstName + ' ' + profile.lastName
  const shareData = { title: name, text: profile.role, url: profileUrl }

  function open() {
    setFeedback('')
    setProfileUrl(new URL('/', window.location.origin).href)
    setCanShare(typeof navigator.share === 'function')
    dialog.current?.showModal()
  }

  async function copyLink() {
    setFeedback('')
    setCopyPending(true)
    try {
      await navigator.clipboard.writeText(profileUrl)
      setFeedback('Link copied.')
    } catch (error) {
      console.warn('Could not copy the profile link.', error)
      linkField.current?.focus()
      linkField.current?.select()
      setFeedback('Select and copy the profile link manually.')
    } finally {
      setCopyPending(false)
    }
  }

  async function shareLink() {
    setFeedback('')
    setSharePending(true)
    try {
      await navigator.share(shareData)
      setFeedback('Share completed.')
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        console.warn('Could not share the profile.', error)
        setFeedback('Sharing is unavailable. You can still copy the link.')
      }
    } finally {
      setSharePending(false)
    }
  }

  return (
    <>
      <button type="button" className="share-trigger rounded-md" title="Share profile"
        aria-label="Share profile" aria-haspopup="dialog" onClick={open}>
        <Share2 size={19} aria-hidden="true" /><span>Share profile</span>
      </button>
      <dialog ref={dialog} aria-labelledby="share-profile-title" className="profile-dialog">
        <header>
          <span className="project-emblem"><Share2 size={23} aria-hidden="true" /></span>
          <h2 id="share-profile-title">Share profile</h2>
          <button type="button" className="dialog-close" aria-label="Close sharing"
            onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="share-field">
          <label htmlFor="profile-link">Profile link</label>
          <input id="profile-link" ref={linkField} value={profileUrl} readOnly
            onFocus={event => event.currentTarget.select()} />
        </div>
        <div className="share-actions">
          <Button type="button" onClick={copyLink} disabled={copyPending || sharePending}>
            {feedback === 'Link copied.' ? <Check size={19} /> : <Copy size={19} />}
            Copy link
          </Button>
          {canShare && (
            <Button type="button" variant="outline" onClick={shareLink} disabled={copyPending || sharePending}>
              <Share2 size={19} /> Share using device
            </Button>
          )}
        </div>
        <p className="share-feedback" aria-live="polite">{feedback}</p>
      </dialog>
    </>
  )
}
