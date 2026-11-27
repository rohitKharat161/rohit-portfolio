import { useEffect, useState } from 'react'
import SectionShell from '@/components/ui/section-shell'

// Output ko apne real project ke output se replace kar sakte ho
const LINES = [
  { cmd: 'terraform apply -auto-approve', out: 'Apply complete! Infrastructure provisioned.' },
  { cmd: 'docker compose up -d', out: 'Services started. Nginx reverse proxy is running.' },
  { cmd: 'ansible-playbook site.yml', out: 'Play complete. failed=0' },
  { cmd: 'kubectl get pods', out: 'Pods are Running with 2 replicas.' },
  { cmd: 'kubectl set image deployment/app app=app:latest', out: 'Rolling update successful.' }
]

export default function Terminal() {
  const [step, setStep] = useState(0)
  const [typed, setTyped] = useState(0)

  useEffect(() => {
    if (step >= LINES.length) return
    const cmd = LINES[step].cmd

    if (typed < cmd.length) {
      const t = setTimeout(() => setTyped(typed + 1), 45)
      return () => clearTimeout(t)
    }

    const t = setTimeout(() => {
      setStep(step + 1)
      setTyped(0)
    }, 1200)
    return () => clearTimeout(t)
  }, [step, typed])

  return (
    <SectionShell id="terminal" eyebrow="How I work" title="Terminal">
      <div className="bg-[#171412] p-6 font-mono text-sm leading-relaxed text-[#f6f4f0] md:p-10">
        {LINES.slice(0, step).map((line) => (
          <div key={line.cmd} className="mb-4">
            <p>
              <span className="text-[#ff4829]">$</span> {line.cmd}
            </p>
            <p className="text-[#8fb59a]">{line.out}</p>
          </div>
        ))}

        {step < LINES.length && (
          <p>
            <span className="text-[#ff4829]">$</span> {LINES[step].cmd.slice(0, typed)}
            <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-[#f6f4f0] align-middle" />
          </p>
        )}
      </div>
    </SectionShell>
  )
}