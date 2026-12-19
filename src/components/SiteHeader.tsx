'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { href: '/', label: 'Home' },
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
]

export function SiteHeader() {
  const path = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  // The menu is a disclosure, with native links and predictable Escape behavior.
  useEffect(() => {
    if (!menuOpen) return
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [menuOpen])

  function active(href: string) {
    return href === '/' ? path === '/' : path === href || path.startsWith(href)
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content" tabIndex={0}>Skip to content</a>
      <div className="header-inner">
        <Link href="/" tabIndex={0} className="brand" aria-label="PK. Prathmesh Kate home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">PK.</span>
          <span>Prathmesh Kate</span>
        </Link>
        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation" id="site-nav">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} tabIndex={0} aria-current={path === href ? 'page' : active(href) ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}>{label}</Link>
          ))}
        </nav>
        <div className="header-controls">
          <ThemeToggle />
          <button ref={toggle} className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(value => !value)}>
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}
