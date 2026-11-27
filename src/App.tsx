import Elias from '@/components/ui/elias-author-hero'
import type { EliasBook } from '@/components/ui/elias-author-hero'
import Technologies from '@/components/ui/technologies'
import Experience from '@/components/ui/experience'
import Skills from '@/components/ui/skills'
import Terminal from '@/components/ui/terminal'
import Projects from '@/components/ui/projects'
import Certifications from '@/components/ui/certifications'
import Contact from '@/components/ui/contact'
import InkCursor from '@/components/ui/ink-cursor'
import ScrollProgress from '@/components/ui/scroll-progress'
import ResumeButton from '@/components/ui/resume-button'

const PROJECTS: EliasBook[] = [
  {
    label: 'Project 01',
    title: 'Cloud & DevOps Portfolio',
    coverLines: ['Cloud &', 'DevOps', 'Portfolio'],
    topics: ['React', 'GitHub Actions', 'EC2'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff9f80' },
    chapter: 'Deployment',
    chapterTitle: 'Live on AWS',
    text: 'React and Tailwind site on an EC2 Ubuntu server behind Nginx, with an Elastic IP, a GitHub Actions pipeline on every push, and CloudWatch alerts over SNS.'
  },
  {
    label: 'Project 02',
    title: 'AWS Student Management System',
    coverLines: ['Student', 'management', 'on AWS'],
    topics: ['Python', 'Flask', 'RDS'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
    chapter: 'Application',
    chapterTitle: 'CRUD on AWS',
    text: 'A Flask app with full CRUD, backed by Amazon RDS MySQL, deployed on EC2 with Nginx and Gunicorn and provisioned with Terraform.'
  },
  {
    label: 'Project 03',
    title: 'Docker & Ansible Infrastructure',
    coverLines: ['Docker &', 'Ansible', 'infra'],
    topics: ['Docker', 'Ansible', 'Nginx'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
    chapter: 'Infrastructure',
    chapterTitle: 'Reverse proxy',
    text: 'Nginx HTTPS reverse proxy with round-robin load balancing over two backends, Ansible automation over SSH, and iptables rules that allow only SSH, HTTP and HTTPS.'
  },
  {
    label: 'Project 04',
    title: 'AWS Three-Tier Flask Notes',
    coverLines: ['Three-tier', 'notes', 'on AWS'],
    topics: ['Terraform', 'ALB', 'Auto Scaling'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#a3c8de' },
    chapter: 'Architecture',
    chapterTitle: 'Three tiers',
    text: 'A Flask notes app on EC2 behind an Application Load Balancer and Auto Scaling, with RDS MySQL in private subnets and CloudWatch alerts through SNS.'
  },
  {
    label: 'Project 05',
    title: 'Jenkins CI/CD with Kubernetes',
    coverLines: ['Jenkins', 'CI/CD', 'on K8s'],
    topics: ['Jenkins', 'Docker', 'Kubernetes'],
    art: 'sunrise',
    colors: { cover: '#f3e3c8', type: '#171412', spine: '#e0b87a' },
    chapter: 'Pipeline',
    chapterTitle: 'Build to cluster',
    text: 'A Jenkins pipeline that tests a Flask app, builds and pushes Docker images, then rolls out two replicas on Minikube with kubectl and a NodePort service.'
  }
]

export default function App() {
  return (
    <>
      <ScrollProgress />
      <InkCursor />
      <ResumeButton />
      <Elias
        brand={{ name: 'Rohit', href: '#top' }}
        navLinks={{
          left: [
            { label: 'Home', href: '#top', active: true },
            { label: 'About', href: '#about' }
          ],
          right: [
            { label: 'Projects', href: '#projects' },
            { label: 'Experience', href: '#experience' }
          ]
        }}
        navCta={{ label: 'Contact', href: '#contact' }}
        navStatus={{ label: 'Open to work', detail: 'AWS & DevOps' }}
        name={{ first: 'Rohit', last: 'Kharat' }}
        portrait={{
          src: '/portrait.png',
          width: 1072,
          height: 1336,
          alt: 'Rohit Kharat, AWS Cloud Engineer and DevOps enthusiast'
        }}
        intro={{
          roles: ['Cloud Engineer', 'DevOps', 'Linux'],
          headline: ['Building reliable cloud', 'and automated infrastructure', 'on AWS.'],
          description: 'B.E. IT graduate working with AWS, Terraform, Docker and CI/CD to build secure and scalable systems.'
        }}
        books={PROJECTS}
        bookCard={{ href: '#projects', open: 'Open', close: 'Close and show the next project', folio: '1' }}
        socialLinks={[
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohit-kharat-12551a372' },
          { label: 'GitHub', href: 'https://github.com/rohitKharat161' },
          { label: 'Email', href: 'mailto:rohitkhrat5242@gmail.com' }
        ]}
      />
      <Technologies />
      <Experience />
      <Skills />
      <Terminal />
      <Projects />
      <Certifications />
      <Contact />
    </>
  )
}