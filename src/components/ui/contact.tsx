import SectionShell from '@/components/ui/section-shell'

export default function Contact() {
  return (
    <SectionShell id="contact" eyebrow="Contact" title="Let's connect.">
      <div className="grid gap-px bg-[#171412]/15 md:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col bg-[#f6f4f0] p-8">
          <p className="max-w-xl text-lg leading-relaxed text-[#171412]/80">
            I am looking for entry-level Cloud and DevOps opportunities. If my skills align with your team's requirements, I would be happy to connect and discuss potential opportunities.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="mailto:rohitkhrat5242@gmail.com"
              className="inline-flex items-center justify-center gap-2 bg-[#171412] px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#f6f4f0] transition hover:bg-[#ff4829]"
            >
              rohitkhrat5242@gmail.com →
            </a>
            <a
              href="tel:+919503024806"
              className="inline-flex items-center justify-center gap-2 border border-[#171412]/25 px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#171412] transition hover:border-[#ff4829] hover:text-[#ff4829]"
            >
              +91 950 302 4806
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-[#f6f4f0] p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77716e]">
            Find me online
          </p>
          <div className="mt-6 flex flex-col gap-4">
            <a
              href="https://www.linkedin.com/in/rohit-kharat-12551a372"
              target="_blank"
              rel="noreferrer"
              className="border-b-2 border-[#ff4829] pb-1 text-sm font-semibold uppercase tracking-[0.12em] hover:text-[#ff4829]"
            >
              LinkedIn →
            </a>
            <a
              href="https://github.com/rohitKharat161"
              target="_blank"
              rel="noreferrer"
              className="border-b-2 border-[#ff4829] pb-1 text-sm font-semibold uppercase tracking-[0.12em] hover:text-[#ff4829]"
            >
              GitHub →
            </a>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}