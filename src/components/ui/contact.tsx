import SectionShell from '@/components/ui/section-shell'

export default function Contact() {
  return (
    <SectionShell id="contact" eyebrow="Contact" title="Let's *connect.*">
      <div className="grid gap-px bg-[var(--line)] md:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col justify-between bg-[var(--page)] p-8 md:p-12">
          <p className="max-w-xl text-xl leading-relaxed text-[var(--ink)]/85 md:text-2xl">
            I am looking for entry-level Cloud and DevOps opportunities. If my skills align with your team's requirements, I would be happy to connect and discuss potential opportunities.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="mailto:rohitkhrat5242@gmail.com"
              className="group inline-flex items-center justify-center gap-3 bg-[var(--ink)] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--page)] transition-colors duration-500 hover:bg-[var(--accent)]"
            >
              rohitkhrat5242@gmail.com
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="tel:+919503024806"
              className="inline-flex items-center justify-center border border-[var(--line-strong)] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink)] transition-colors duration-500 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              +91 950 302 4806
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-[var(--page)] p-8 md:p-12">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            <span className="h-px w-6 bg-[var(--accent)]" />
            Find me online
          </p>

          <div className="mt-8 flex flex-col gap-6">
            <a
              href="https://www.linkedin.com/in/rohit-kharat-12551a372"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border-b border-[var(--line-strong)] pb-4 text-2xl font-black uppercase tracking-[-0.02em] transition-colors duration-500 hover:text-[var(--accent)]"
            >
              LinkedIn
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="https://github.com/rohitKharat161"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border-b border-[var(--line-strong)] pb-4 text-2xl font-black uppercase tracking-[-0.02em] transition-colors duration-500 hover:text-[var(--accent)]"
            >
              GitHub
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}