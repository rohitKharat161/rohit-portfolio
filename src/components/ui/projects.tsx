import SectionShell from '@/components/ui/section-shell'

type Project = {
  title: string
  description: string
  techStack: string[]
  github: string
  live?: string
  points: string[]
}

const PROJECTS: Project[] = [
  {
    title: 'Cloud & DevOps Portfolio Deployment',
    description:
      'React.js and Tailwind CSS portfolio deployed on an AWS EC2 Ubuntu server using Nginx, with an Elastic IP for a fixed public address.',
    techStack: ['React.js', 'Tailwind CSS', 'GitHub Actions', 'AWS EC2', 'Nginx', 'CloudWatch', 'SNS', 'Elastic IP', 'EmailJS'],
    github: 'https://github.com/rohitKharat161/beautiful-react-tailwind-portfolio',
    points: [
      'Set up a GitHub Actions pipeline that builds and deploys the site on every push to GitHub.',
      'Configured CloudWatch to monitor CPU usage, with email alerts through SNS when usage is high.',
      'Developed the responsive website, including a working contact form using EmailJS.'
    ]
  },
  {
    title: 'AWS Student Management System',
    description:
      'Student Management System built with Python and Flask, with full CRUD for student records, stored in Amazon RDS MySQL.',
    techStack: ['Python', 'Flask', 'MySQL', 'AWS EC2', 'Amazon RDS', 'Terraform', 'Nginx', 'Gunicorn'],
    github: 'https://github.com/rohitKharat161/aws-student-management-system',
    points: [
      'Developed add, view, update and delete functions for student records.',
      'Integrated Amazon RDS (MySQL) for reliable and structured data storage.',
      'Deployed on AWS EC2 (Ubuntu) using Nginx and Gunicorn, with Terraform for infrastructure provisioning.'
    ]
  },
  {
    title: 'Docker & Ansible Infrastructure with Nginx Reverse Proxy',
    description:
      'Multi-server environment built with Docker Compose, with an Nginx HTTPS reverse proxy load balancing across two backend servers.',
    techStack: ['Docker', 'Docker Compose', 'Ansible', 'Nginx', 'Linux', 'SSH', 'iptables', 'HTTPS', 'Git', 'GitHub'],
    github: 'https://github.com/rohitKharat161/docker-ansible-nginx',
    points: [
      'Configured Nginx as an HTTPS reverse proxy with HTTP-to-HTTPS redirection and round-robin load balancing.',
      'Automated backend configuration and health checks with Ansible over SSH, and hardened SSH by disabling root and password login.',
      'Restricted inbound access with iptables, allowing only SSH, HTTP and HTTPS. Tested failover by stopping one backend.'
    ]
  },
  {
    title: 'AWS Three-Tier Flask Notes Application',
    description:
      'Three-tier Notes application with a Flask application tier and a MySQL database tier, provisioned on AWS with Terraform.',
    techStack: ['AWS EC2', 'VPC', 'ALB', 'Auto Scaling', 'RDS', 'S3', 'IAM', 'SSM', 'CloudWatch', 'SNS', 'Terraform', 'Python', 'Flask', 'MySQL'],
    github: 'https://github.com/rohitKharat161/aws-devops-notes-app',
    points: [
      'Provisioned VPC, public and private subnets with Terraform (infrastructure as code).',
      'Deployed on EC2 behind an Application Load Balancer and Auto Scaling Group, with RDS MySQL in private subnets.',
      'Used IAM roles and SSM Parameter Store for app access, and set up CloudWatch monitoring with SNS email alerts.'
    ]
  },
  {
    title: 'Jenkins-Based CI/CD Pipeline with Docker & Kubernetes',
    description:
      'End-to-end CI/CD pipeline in Jenkins that tests, builds and deploys a Flask application to Kubernetes (Minikube).',
    techStack: ['Jenkins', 'Git', 'GitHub', 'Docker', 'Docker Hub', 'Kubernetes', 'Minikube', 'Python', 'Flask', 'YAML', 'Groovy'],
    github: 'https://github.com/rohitKharat161/jenkins-kubernetes-cicd',
    points: [
      'Integrated GitHub with Jenkins so each build fetches the latest source, runs Python unit tests, and builds Docker images.',
      'Pushed images tagged with Jenkins build numbers to Docker Hub.',
      'Deployed with a two-replica Deployment and NodePort Service, with automated rolling updates using kubectl set image.'
    ]
  }
]

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const isLast = index === total - 1
  const number = `0${index + 1}`

  return (
    <div
      className={`group relative flex flex-col overflow-hidden bg-[var(--page)] p-8 transition-colors duration-500 hover:bg-[var(--paper)] md:p-10 ${
        isLast ? 'md:col-span-2' : ''
      }`}
    >
      <span className="serif-accent absolute right-8 top-6 text-6xl text-[var(--accent)]/20 transition-colors duration-500 group-hover:text-[var(--accent)]/60">
        {number}
      </span>

      {isLast ? (
        <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col">
            <h3 className="display pr-16 text-2xl md:text-3xl">{project.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{project.description}</p>

            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-[var(--ink)]/80">
              {project.points.map((point) => (
                <li key={point} className="flex gap-4">
                  <span className="mt-3 h-px w-5 shrink-0 bg-[var(--accent)] transition-all duration-500 group-hover:w-8" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="border border-[var(--line-strong)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink)]/80">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-9">
              <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border-b-2 border-[var(--accent)] pb-1 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:text-[var(--accent)]">
                View on GitHub <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <img
              src="/car.png"
              alt="Sketch of a luxury car"
              className="w-full max-w-xs object-contain grayscale transition duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      ) : (
        <>
          <h3 className="display pr-16 text-2xl md:text-3xl">{project.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{project.description}</p>

          <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-[var(--ink)]/80">
            {project.points.map((point) => (
              <li key={point} className="flex gap-4">
                <span className="mt-3 h-px w-5 shrink-0 bg-[var(--accent)] transition-all duration-500 group-hover:w-8" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="border border-[var(--line-strong)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink)]/80">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-9">
            <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 border-b-2 border-[var(--accent)] pb-1 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:text-[var(--accent)]">
              View on GitHub <span aria-hidden>→</span>
            </a>
          </div>
        </>
      )}
    </div>
  )
}

export default function Projects() {
  return (
    <SectionShell id="projects" eyebrow="Projects" title="What I have *built*">
      <div className="grid gap-px bg-[var(--line)] md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} total={PROJECTS.length} />
        ))}
      </div>
    </SectionShell>
  )
}