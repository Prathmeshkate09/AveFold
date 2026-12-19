import { ArrowRight } from 'lucide-react'
import { profile } from '@/data/profile'
import type { Project } from '@/data/projects'
import { FeaturedProject } from './FeaturedProject'

function ChangeWorkflow() {
  const stages = [
    ['Request', 'Authenticated request and durable intake'],
    ['Analyze', 'Seven agents collect evidence and plan'],
    ['Approve', 'Policy check and human plan approval'],
    ['Execute', 'Scoped, bounded tool calls'],
    ['Verify', 'Independent checks and audit evidence'],
    ['Recover', 'Rollback from hashed snapshots when required'],
  ]
  return (
    <section className="case-showcase" aria-labelledby="workflow-title">
      <div className="showcase-intro">
        <p className="eyebrow">Architecture</p>
        <h2 id="workflow-title">From request to verified outcome.</h2>
        <p>The documented sandbox models a customer identifier migration across four synthetic enterprise systems. The workflow records evidence at each stage.</p>
      </div>
      <ol className="workflow">
        {stages.map(([title, detail]) => (
          <li key={title}><strong>{title}</strong><span>{detail}</span><ArrowRight size={17} aria-hidden="true" /></li>
        ))}
      </ol>
      <p className="evidence-note">Sandbox architecture from the <a href="https://github.com/Prathmeshkate09/Enterprise_ChangeOps" target="_blank" rel="noopener noreferrer" tabIndex={0}>project documentation</a>. Production writes are disabled.</p>
    </section>
  )
}

function ScamShowcase() {
  return (
    <section className="case-showcase scam-showcase" aria-labelledby="scam-demo-title">
      <div className="showcase-intro">
        <p className="eyebrow">Interactive example</p>
        <h2 id="scam-demo-title">What makes a message suspicious?</h2>
        <p>Inspect a sample delivery scam and its two highlighted warning signs. The example illustrates the explanation format.</p>
        <a className="text-link" href="https://scam-shield-ai-tlux.vercel.app/" target="_blank" rel="noopener noreferrer" tabIndex={0}>Open the application <ArrowRight size={18} aria-hidden="true" /></a>
        <p className="evidence-note">The application requires sign-in for analysis.</p>
      </div>
      <FeaturedProject project={profile.featuredProject} />
    </section>
  )
}

function CatalogShowcase() {
  return (
    <section className="case-showcase catalog-showcase" aria-labelledby="catalog-bench-title">
      <div className="showcase-intro">
        <p className="eyebrow">Reconciliation example</p>
        <h2 id="catalog-bench-title">Protecting the last valid catalog.</h2>
        <p>A fictional grocer reports a stock change with an invalid negative price. CatalogBridge quarantines the invalid update and keeps the last valid price and availability.</p>
      </div>
      <div className="reconciliation">
        <div><span>Incoming feed</span><strong>100 cartons</strong><p>Invalid negative price</p></div>
        <ArrowRight aria-hidden="true" />
        <div><span>Validation</span><strong>Quarantined</strong><p>Ops can investigate and replay</p></div>
        <ArrowRight aria-hidden="true" />
        <div><span>Published catalog</span><strong>Unavailable</strong><p>Last valid record preserved</p></div>
      </div>
      <div className="benchmark">
        <div>
          <p className="eyebrow">Measured results</p>
          <h3>Batching improved completion time.</h3>
          <p>Median synchronous completion of a local workload inserting 10,000 items for each of three simulated stores.</p>
          <a className="text-link" href="https://github.com/Prathmeshkate09/CatalogBridge/blob/main/docs/benchmark.md" target="_blank" rel="noopener noreferrer" tabIndex={0}>Benchmark methodology <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="benchmark-bars" role="group" aria-label="Local median completion times">
          <div className="bar-row"><span>Before batching</span><strong>25.719 s</strong><span className="bar-track" aria-hidden="true"><i style={{ width: '100%' }} /></span></div>
          <div className="bar-row"><span>After batching</span><strong>5.925 s</strong><span className="bar-track" aria-hidden="true"><i style={{ width: `${5.925 / 25.719 * 100}%` }} /></span></div>
          <p className="evidence-note">Local benchmark, limited to the documented test workload.</p>
        </div>
      </div>
    </section>
  )
}

export function ProjectShowcase({ project }: { project: Project }) {
  switch (project.slug) {
    case 'enterprise-changeops': return <ChangeWorkflow />
    case 'scamshield-ai': return <ScamShowcase />
    case 'catalogbridge': return <CatalogShowcase />
    default: return null
  }
}
