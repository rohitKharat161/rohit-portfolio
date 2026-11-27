import * as SimpleIcons from 'simple-icons'
import { Network } from 'lucide-react'
import SectionShell from '@/components/ui/section-shell'

type Tech = {
  name: string
  icon?: string
  lucide?: 'network'
  text?: string
}

const TECHS: Tech[] = [
  { name: 'AWS', text: 'AWS' },
  { name: 'Terraform', icon: 'siTerraform' },
  { name: 'Docker', icon: 'siDocker' },
  { name: 'Kubernetes', icon: 'siKubernetes' },
  { name: 'Jenkins', icon: 'siJenkins' },
  { name: 'Ansible', icon: 'siAnsible' },
  { name: 'Nginx', icon: 'siNginx' },
  { name: 'Linux', icon: 'siLinux' },
  { name: 'Python', icon: 'siPython' },
  { name: 'MySQL', icon: 'siMysql' },
  { name: 'Git', icon: 'siGit' },
  { name: 'GitHub', icon: 'siGithub' },
  { name: 'Networking', lucide: 'network' }
]

export default function Technologies() {
  return (
    <SectionShell id="technologies" eyebrow="Technologies I work with" title="Tools & stack">
      <div className="flex flex-wrap border-l border-t border-[#171412]/15">
        {TECHS.map((tech) => {
          const Icon = tech.icon ? (SimpleIcons as Record<string, any>)[tech.icon] : undefined

          return (
            <div
              key={tech.name}
              className="flex flex-[1_1_50%] flex-col items-start gap-5 border-b border-r border-[#171412]/15 bg-[#f6f4f0] p-6 transition-colors hover:bg-[#ede8df] sm:flex-[1_1_33.333%] md:flex-[1_1_25%] lg:flex-[1_1_20%]"
            >
              {tech.text ? (
                <span className="flex h-10 w-10 items-center justify-center bg-[#171412] text-[11px] font-bold text-[#f6f4f0]">
                  {tech.text}
                </span>
              ) : tech.lucide === 'network' ? (
                <Network className="h-10 w-10 text-[#171412]" strokeWidth={1.5} />
              ) : Icon ? (
                <svg role="img" viewBox="0 0 24 24" className="h-10 w-10" fill={`#${Icon.hex}`}>
                  <path d={Icon.path} />
                </svg>
              ) : null}
              <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[#171412]">
                {tech.name}
              </span>
            </div>
          )
        })}
      </div>
    </SectionShell>
  )
}