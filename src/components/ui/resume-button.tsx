export default function ResumeButton() {
  return (
    <a
      href="/resume.pdf"
      download="Rohit_Kharat_Resume.pdf"
      className="fixed bottom-6 right-6 z-[9997] inline-flex items-center gap-2 bg-[#171412] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f6f4f0] shadow-lg transition hover:bg-[#ff4829]"
    >
      Resume ↓
    </a>
  )
}