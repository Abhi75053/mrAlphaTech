// Edit this file to add, remove or update services and company content.
import { BrainCircuit, ShieldCheck, Cloud, Network, Code2, Database, Workflow, Headset, Blocks, Smartphone } from 'lucide-react'

export const services = [
  { icon: BrainCircuit, tag: 'AIaaS', title: 'AI & Automation', desc: 'Turn repetitive work into intelligent workflows with practical AI that delivers measurable value.', items: ['AI strategy & implementation', 'AI agents and chatbots', 'Workflow automation', 'LLM integration'] },
  { icon: ShieldCheck, tag: 'SECaaS', title: 'Cybersecurity', desc: 'Reduce risk, strengthen your defences and build confidence across your digital environment.', items: ['Security assessments', 'Vulnerability management', 'Penetration testing', 'Security monitoring'] },
  { icon: Code2, tag: 'SaaS', title: 'Software & Product Development', desc: 'Custom digital products designed around your people, processes and business goals.', items: ['Web applications', 'Custom business software', 'API development', 'Product engineering'] },
  { icon: Network, tag: 'NaaS', title: 'Networking', desc: 'Reliable, secure connectivity that keeps teams, sites and systems working together.', items: ['Network design & setup', 'Wi-Fi and LAN solutions', 'VPN and remote access', 'Network monitoring'] },
  { icon: Cloud, tag: 'CaaS / IaaS', title: 'Cloud & Infrastructure', desc: 'Build a resilient foundation with cloud platforms and infrastructure that scale.', items: ['Cloud migration', 'AWS and Azure solutions', 'Server & storage management', 'Backup and disaster recovery'] },
  { icon: Workflow, tag: 'DevOps', title: 'DevOps & Platform Engineering', desc: 'Ship better software faster through streamlined delivery and dependable operations.', items: ['CI/CD pipelines', 'Infrastructure as code', 'Containerisation', 'Observability'] },
  { icon: Database, tag: 'DaaS', title: 'Data & Analytics', desc: 'Make better decisions with clean data, useful dashboards and actionable insights.', items: ['Data engineering', 'Business intelligence', 'Data visualisation', 'Reporting automation'] },
  { icon: Headset, tag: 'ITaaS', title: 'Managed IT & Support', desc: 'Keep your technology dependable with proactive support and expert guidance.', items: ['IT helpdesk', 'System administration', 'Device management', 'IT consulting'] },
  { icon: Blocks, tag: 'XaaS', title: 'Digital Transformation', desc: 'Connect your tools, teams and processes to create a simpler digital business.', items: ['Technology roadmaps', 'Process modernisation', 'System integration', 'Technical consulting'] },
  { icon: Smartphone, tag: 'App Development', title: 'Mobile & Experience', desc: 'Create intuitive digital experiences that work beautifully across devices.', items: ['Android and iOS apps', 'UI/UX design', 'Progressive web apps', 'Performance optimisation'] },
]

export const stats = [
  { value: 'End-to-end', label: 'technology partnership' },
  { value: 'Security-first', label: 'approach to delivery' },
  { value: 'AI-ready', label: 'solutions for what’s next' },
  { value: 'Scalable', label: 'systems built to grow' },
]
