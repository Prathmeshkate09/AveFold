import { photos } from './photos'
import type { PhotoData } from './photos'

export interface Project {
  slug: string
  name: string
  category: string
  title: string
  summary: string
  repository: string
  photo: PhotoData
  status: string
  problemTitle: string
  problem: string
  solutionTitle: string
  solution: string
  features: readonly { title: string; detail: string }[]
  stack: readonly string[]
}

export const projects = [
  {
    slug: 'enterprise-changeops',
    name: 'Enterprise ChangeOps',
    category: 'Enterprise systems · Applied AI',
    title: 'Governed change across complex systems.',
    summary: 'An event-driven platform for planning, approving, executing and verifying high-risk enterprise changes.',
    repository: 'https://github.com/Prathmeshkate09/Enterprise_ChangeOps',
    photo: photos.changeops,
    status: 'Synthetic sandbox · Private deployment',
    problemTitle: 'One migration, many dependencies.',
    problem: 'A change to one schema can affect customer APIs, CRM, analytics and support systems. Teams need a reliable way to establish authorization, control execution and recover from partial failure.',
    solutionTitle: 'Approval-bound execution.',
    solution: 'Seven bounded AI agents gather evidence and propose changes. Application code evaluates policy, records approval against a canonical plan hash, executes only approved actions, and verifies or rolls back the result.',
    features: [
      { title: 'Human-approved plans', detail: 'A canonical plan hash binds approval to the reviewed actions and their arguments.' },
      { title: 'Durable workflows', detail: 'Transactional intake, resumable execution, bounded retries and dead-letter handling support recovery.' },
      { title: 'Scoped execution', detail: 'A typed tool registry enforces tenant-aware identity, quotas and authorization.' },
      { title: 'Independent evidence', detail: 'Verification and hashed snapshots support auditable completion and rollback.' },
    ],
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'Google ADK', 'Firestore', 'Pub/Sub', 'Cloud Run'],
  },
  {
    slug: 'scamshield-ai',
    name: 'ScamShield AI',
    category: 'Applied AI · Security',
    title: 'Clarity before a risky click.',
    summary: 'An explainable scam-risk assessment application for messages, screenshots, URLs and voice transcripts.',
    repository: 'https://github.com/Prathmeshkate09/ScamShield-AI',
    photo: photos.scamshield,
    status: 'Security-focused MVP',
    problemTitle: 'Pressure makes scams persuasive.',
    problem: 'Suspicious messages combine impersonation, urgency and payment requests. People need understandable reasons to pause and verify what they receive.',
    solutionTitle: 'A structured assessment.',
    solution: 'The browser submits content through authenticated workflows. FastAPI validates the input and combines deterministic checks with structured model output to produce risk indicators, explanations and practical next actions.',
    features: [
      { title: 'Four input modes', detail: 'Text, screenshots, URL strings and browser-captured voice transcripts share a structured assessment flow.' },
      { title: 'Explainable findings', detail: 'Risk level, confidence, warning signs and next steps help users make an informed decision.' },
      { title: 'Protected history', detail: 'Supabase authentication, private screenshot storage and user-scoped persistence limit access to sensitive results.' },
      { title: 'Controlled analysis', detail: 'Validated uploads, Redis-backed limits and explicit demo mode support predictable behavior.' },
    ],
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'Supabase', 'PostgreSQL', 'Redis', 'OpenAI / Gemini'],
  },
  {
    slug: 'catalogbridge',
    name: 'CatalogBridge',
    category: 'Backend systems · Data integration',
    title: 'One reliable catalog from many merchant feeds.',
    summary: 'A catalog ingestion and reconciliation API that normalizes restaurant menus, grocery inventories and pharmacy products.',
    repository: 'https://github.com/Prathmeshkate09/CatalogBridge',
    photo: photos.catalogbridge,
    status: 'v0.4 · Local simulated merchants',
    problemTitle: 'Merchant data comes in many formats.',
    problem: 'Merchants submit catalogs in different formats. Partial updates, duplicates, invalid prices and missing inventory can make downstream listings inconsistent.',
    solutionTitle: 'Validate, reconcile, publish.',
    solution: 'Merchant-scoped adapters validate and normalize feeds, reconcile versions and hashes, and publish only eligible data. Invalid records enter a recoverable quarantine while the delivery API serves the last valid catalog.',
    features: [
      { title: 'Adapter-based ingestion', detail: 'Menu JSON, retail JSON and CSV map into a unified catalog with shared schema rules.' },
      { title: 'Reliable reconciliation', detail: 'Full snapshots, deltas, sequential revisions and idempotency protect catalog consistency.' },
      { title: 'Background processing', detail: 'A PostgreSQL-backed queue allows merchants to submit feeds for durable asynchronous processing.' },
      { title: 'Operational recovery', detail: 'Dead-letter replay, schema-gap reports, health metrics and isolated backup-restore drills support investigation.' },
    ],
    stack: ['Python 3.13', 'FastAPI', 'PostgreSQL 17', 'SQLAlchemy', 'Alembic', 'Docker Compose', 'pytest'],
  },
] satisfies readonly Project[]

export function findProject(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug)
}

export const projectHref = (project: Pick<Project, 'slug'>) => '/projects/' + project.slug + '/'
