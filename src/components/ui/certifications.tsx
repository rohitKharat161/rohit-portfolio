import SectionShell from '@/components/ui/section-shell'

const CERTIFICATIONS = [
  {
    name: 'Essentials of Cloud Computing and Virtualisation',
    issuer: 'NIELIT (Govt. of India)',
    date: 'Feb 2026',
    note: 'Upskilling programme, Grade A'
  },
  {
    name: 'AWS Solutions Architecture Job Simulation',
    issuer: 'Forage',
    date: 'Jul 2025',
    note: 'Job simulation'
  }
]

export default function Certifications() {
  return (
    <SectionShell id="certifications" eyebrow="Certifications" title="*Credentials*">
      <div className="grid gap-px bg-[var(--line)] md:grid-cols-2">
        {CERTIFICATIONS.map((cert, index) => (
          <div
            key={cert.name}
            className="group relative flex flex-col overflow-hidden bg-[var(--page)] p-8 transition-colors duration-500 hover:bg-[var(--paper)] md:p-12"
          >
            <span className="serif-accent absolute right-8 top-6 text-6xl text-[var(--accent)]/20 transition-colors duration-500 group-hover:text-[var(--accent)]/60">
              0{index + 1}
            </span>

            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              <span className="h-px w-6 bg-[var(--accent)]" />
              {cert.issuer} / {cert.date}
            </p>

            <h3 className="display mt-6 pr-16 text-2xl md:text-3xl">{cert.name}</h3>

            <p className="mt-6 text-sm leading-relaxed text-[var(--muted)]">{cert.note}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}