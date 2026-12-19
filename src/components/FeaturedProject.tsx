'use client'

import { Fragment, useRef } from 'react'
import { ArrowRight, ArrowUpRight, Lightbulb, MessageSquare, ShieldCheck, X } from 'lucide-react'
import type { Profile } from '@/data/profile'

export function FeaturedProject({ project, compact = false }: { project: Profile['featuredProject']; compact?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const warningCount = project.example.filter(part => part.highlight).length

  return (
    <div className={compact ? 'example-compact' : 'example-showcase'}>
      {!compact && <div className="sample-message">
        <div className="sample-label"><MessageSquare size={15} aria-hidden="true" /> Sample message</div>
        <blockquote>
          {project.example.map(({ text, highlight }) => (
            <Fragment key={text}>{highlight ? <mark>{text}</mark> : text}</Fragment>
          ))}
        </blockquote>
        <div className="sample-result">
          <span className="signal-dot" />
          <span>{warningCount} warning signs</span>
          <span className="sample-note">Illustrative</span>
        </div>
      </div>}
      <button type="button" className={compact ? 'text-link' : 'button button-primary'} aria-haspopup="dialog"
        aria-label={compact ? 'Try ScamShield example' : `Featured project ${project.name} See example`}
        onClick={() => dialog.current?.showModal()}>
        {compact ? 'Try ScamShield example' : 'See example'} <ArrowRight size={19} aria-hidden="true" />
      </button>
      <dialog ref={dialog} aria-labelledby="featured-project-title" className="profile-dialog">
        <header>
          <span className="project-emblem"><ShieldCheck size={25} aria-hidden="true" /></span>
          <h2 id="featured-project-title">{project.name}</h2>
          <button type="button" className="dialog-close" aria-label="Close example"
            onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <p>{project.introduction}</p>
        <blockquote>
          {project.example.map(({ text, highlight }) => (
            <Fragment key={text}>{highlight ? <mark>{text}</mark> : text}</Fragment>
          ))}
        </blockquote>
        <div className="project-explanation">
          <Lightbulb size={20} aria-hidden="true" />
          <div>
            <strong>{project.explanationTitle}</strong>
            <p>{project.explanation}</p>
          </div>
        </div>
        <a href={project.repository} target="_blank" rel="noopener noreferrer" tabIndex={0}
          className="project-source">
          View source on GitHub <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </dialog>
    </div>
  )
}
