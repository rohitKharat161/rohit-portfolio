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
    <SectionShell id="experience" eyebrow="Experience" title="Where I have worked">
      <div className="grid gap-px bg-[#171412]/15">
        {JOBS.map((job) => (
          <div key={job.role} className="grid gap-6 bg-[#f6f4f0] py-10 md:grid-cols-[1fr_2fr]">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-[-0.02em]">{job.role}</h3>
              <p className="mt-2 text-sm text-[#77716e]">
                {job.company}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff4829]">
                {job.location} / {job.period}
              </p>
            </div>
            <ul className="space-y-3 text-[15px] leading-relaxed text-[#171412]/80">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2.5 h-[2px] w-4 shrink-0 bg-[#ff4829]" />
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