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
    <SectionShell id="certifications" eyebrow="Certifications" title="Credentials">
      <div className="grid gap-px bg-[#171412]/15 md:grid-cols-2">
        {CERTIFICATIONS.map((cert) => (
          <div key={cert.name} className="flex flex-col bg-[#f6f4f0] p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ff4829]">
              {cert.issuer} / {cert.date}
            </p>
            <h3 className="mt-3 text-xl font-black uppercase leading-tight tracking-[-0.02em]">
              {cert.name}
            </h3>
            <p className="mt-4 flex items-center gap-3 text-sm text-[#77716e]">
              <span className="h-[2px] w-4 bg-[#ff4829]" />
              {cert.note}
            </p>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}