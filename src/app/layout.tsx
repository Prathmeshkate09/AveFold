import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/manrope'
import '@fontsource-variable/newsreader'
import './globals.css'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'

export const metadata: Metadata = {
  title: { default: 'Prathmesh Kate | Software Engineer', template: '%s | Prathmesh Kate' },
  description: 'Explore Prathmesh Kate’s software engineering portfolio, selected projects and contact details.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    siteName: 'Prathmesh Kate',
    title: 'Prathmesh Kate | Software Engineer',
    description: 'Selected projects in backend engineering, applied AI and reliable systems.',
  },
}

const initializeTheme = `
(function () {
  var theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  try {
    var saved = localStorage.getItem('profile-theme');
    if (saved === 'dark' || saved === 'light') theme = saved;
  } catch (error) {
    console.warn('Using the system theme because storage is unavailable.', error);
  }
  document.documentElement.dataset.theme = theme;
})();
`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
