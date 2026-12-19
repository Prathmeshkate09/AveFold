'use client'

import { useEffect, useState } from 'react'
import { Check, UserRoundPlus } from 'lucide-react'
import type { Profile } from '@/data/profile'
import { downloadContact } from '@/lib/contact'
import { Button } from '@/components/ui/button'

export function SaveContact({ profile }: { profile: Profile }) {
  const [status, setStatus] = useState<'idle' | 'started' | 'error'>('idle')

  useEffect(() => {
    if (status !== 'started') return
    const timeout = window.setTimeout(() => setStatus('idle'), 2800)
    return () => window.clearTimeout(timeout)
  }, [status])

  function save() {
    try {
      downloadContact(profile)
      setStatus('started')
    } catch (error) {
      console.error('Contact file generation failed.', error)
      setStatus('error')
    }
  }

  return (
    <>
      <Button type="button" onClick={save} className="primary-action">
        {status === 'started' ? <Check size={20} /> : <UserRoundPlus size={20} />}
        {status === 'started' ? 'File ready' : 'Save Contact'}
      </Button>
      <span role="status" className="sr-only">
        {status === 'started' && 'Contact file created. Download started.'}
      </span>
      {status === 'error' && (
        <p className="order-last col-span-full text-sm wrap-anywhere" role="alert">
          Couldn’t download the contact. Add this email manually: {profile.email}
        </p>
      )}
    </>
  )
}
