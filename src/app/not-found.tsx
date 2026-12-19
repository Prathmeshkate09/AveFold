import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="content-width page-intro">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>Explore the selected projects or return to the homepage.</p>
      <Link className="button button-primary" href="/projects/" tabIndex={0}>Browse projects</Link>
    </section>
  )
}
