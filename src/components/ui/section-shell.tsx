import type { ReactNode } from 'react'
import Reveal from '@/components/ui/reveal'

type SectionShellProps = {
  id: string
  eyebrow: string
  title: string
  children: ReactNode
}

export default function SectionShell({ id, eyebrow, title, children }: SectionShellProps) {
  return (
    <section
      id={id}
      className="border-t border-[var(--line)] bg-[var(--page)] text-[var(--ink)] font-sans"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 lg:px-[40px]">
        <Reveal>
          <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                {eyebrow}
              </p>
              <h2 className="mt-3 text-5xl font-black uppercase leading-[0.9] tracking-[-0.03em] md:text-7xl">
                {title}
              </h2>
            </div>
            <span className="h-[2px] w-16 bg-[var(--accent)] md:mb-3" />
          </div>
        </Reveal>

        <Reveal delay={0.15}>{children}</Reveal>
      </div>
    </section>
  )
}