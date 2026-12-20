import type { ReactNode } from 'react'
import Reveal from '@/components/ui/reveal'

type SectionShellProps = {
  id: string
  eyebrow: string
  title: string
  children: ReactNode
}

// Title mein *word* likhoge to wo word italic serif mein dikhega
function renderTitle(title: string) {
  const parts = title.split(/(\*[^*]+\*)/g)

  return parts.map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <span key={i} className="serif-accent normal-case text-[var(--accent)]">
        {part.slice(1, -1)}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

export default function SectionShell({ id, eyebrow, title, children }: SectionShellProps) {
  return (
    <section id={id} className="relative z-10 border-t border-[var(--line)] bg-[var(--page)] text-[var(--ink)]">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 lg:px-[40px]">
        <Reveal>
          <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
                <span className="h-px w-8 bg-[var(--accent)]" />
                {eyebrow}
              </p>
              <h2 className="display mt-5 text-5xl md:text-7xl lg:text-[6.5rem]">{renderTitle(title)}</h2>
            </div>
            <span className="hidden h-px w-24 bg-[var(--line-strong)] md:mb-4 md:block" />
          </div>
        </Reveal>

        <Reveal delay={0.15}>{children}</Reveal>
      </div>
    </section>
  )
}