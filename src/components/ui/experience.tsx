import SectionShell from '@/components/ui/section-shell'

const JOBS = [
  {
    role: 'AWS Cloud Intern',
    company: 'Plasmid Innovation Ltd.',
    location: 'Remote',
    period: 'Mar 2025 – May 2025',
    points: [
      'Configured AWS IAM users, groups, roles and permission policies using least privilege, and enabled MFA.',
      'Provisioned EC2 instances and created S3 buckets with controlled access through the AWS Console.',
      'Explored VPC networking, CloudWatch monitoring and AWS Lambda through hands-on labs.'
    ]
  },
  {
    role: 'Cloud Computing Intern',
    company: 'Techno Growth Software Solutions Pvt. Ltd.',
    location: 'Remote',
    period: 'Dec 2024 – Jan 2025',
    points: [
      'Hosted a static website on EC2 using Nginx and set up CloudWatch alarms with email notifications.',
      'Launched and managed Ubuntu and Windows EC2 instances, accessed via SSH and RDP.',
      'Completed hands-on AWS training in EC2, VPC, IAM, S3 and CloudWatch, and practiced RDS, ELB, SNS and Lambda.'
    ]
  }
]

export default function Experience() {
  return (
    <SectionShell id="experience" eyebrow="Experience" title="Where I have *worked*">
      <div className="grid gap-px bg-[var(--line)]">
        {JOBS.map((job, index) => (
          <div
            key={job.role}
            className="group grid gap-8 bg-[var(--page)] py-12 transition-colors duration-500 hover:bg-[var(--paper)] md:grid-cols-[1fr_2fr] md:gap-16"
          >
            <div>
              <p className="serif-accent text-2xl text-[var(--accent)]">0{index + 1}</p>
              <h3 className="display mt-3 text-3xl md:text-4xl">{job.role}</h3>
              <p className="mt-3 text-sm text-[var(--ink)]/80">{job.company}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                {job.location} / {job.period}
              </p>
            </div>

            <ul className="space-y-4 text-[15px] leading-relaxed text-[var(--ink)]/80">
              {job.points.map((point) => (
                <li key={point} className="flex gap-4">
                  <span className="mt-3 h-px w-6 shrink-0 bg-[var(--accent)] transition-all duration-500 group-hover:w-10" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}