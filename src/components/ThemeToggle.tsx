'use client'

import { useSyncExternalStore } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

function subscribe(callback: () => void) {
  window.addEventListener('profile-theme-change', callback)
  return () => window.removeEventListener('profile-theme-change', callback)
}

function getDark() {
  return document.documentElement.dataset.theme === 'dark'
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getDark, () => false)
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'

  function toggleTheme() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    window.dispatchEvent(new Event('profile-theme-change'))
    try {
      localStorage.setItem('profile-theme', next)
    } catch (error) {
      console.warn('The theme changed for this visit only. Could not save it.', error)
    }
  }

  return (
    <Button type="button" variant="outline" size="icon" title={label}
      aria-label={label} onClick={toggleTheme} className="theme-toggle">
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </Button>
  )
}
