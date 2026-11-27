import SectionShell from '@/components/ui/section-shell'

const SKILL_GROUPS: { title: string; items: string[] }[] = [
  {
    title: 'AWS Services',
    items: ['AWS EC2', 'VPC', 'IAM', 'S3', 'RDS', 'Application Load Balancer', 'Auto Scaling', 'CloudWatch', 'SNS', 'Lambda']
  },
  {
    title: 'DevOps & CI/CD',
    items: ['Docker', 'Docker Compose', 'Kubernetes (Minikube)', 'Jenkins', 'Git', 'GitHub', 'GitHub Actions', 'Terraform', 'Ansible', 'CI/CD Pipeline']
  },
  {
    title: 'Linux & Networking',
    items: ['Linux (Ubuntu)', 'Nginx', 'iptables', 'SSH hardening', 'HTTPS', 'Load balancing', 'VPC networking']
  },
  {
    title: 'Languages & Databases',
    items: ['Python', 'MySQL', 'Bash scripting', 'AWS CloudFormation (Basic Knowledge)']
  }
]

export default function Skills() {
  return (
    <SectionShell id="skills" eyebrow="Skills" title="What I bring">
      <div className="grid gap-px bg-[#171412]/15 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="bg-[#f6f4f0] p-8">
            <h3 className="mb-5 text-lg font-black uppercase tracking-[-0.01em]">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="border border-[#171412]/25 px-3 py-1.5 text-xs font-medium text-[#171412]/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}