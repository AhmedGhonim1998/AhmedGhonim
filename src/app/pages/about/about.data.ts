export interface CorePillar {
  title: string;
  icon: string;
  description: string;
}

export interface EngineeringStage {
  eyebrow: string;
  title: string;
  description: string;
  example: string;
}

export const CORE_PILLARS: CorePillar[] = [
  {
    title: 'Enterprise Engineering',
    icon: 'domain',
    description:
      'Delivering maintainable applications tailored to multi-department aviation and HR operations.',
  },
  {
    title: 'Backend & Data Design',
    icon: 'dns',
    description:
      'Building .NET APIs, business logic layers, and normalized SQL Server schemas for long-term integrity.',
  },
  {
    title: 'System Architecture',
    icon: 'account_tree',
    description:
      'Structuring clean service boundaries, modular Angular UIs, and direct external integrations.',
  },
  {
    title: 'Problem Solving',
    icon: 'psychology',
    description:
      'Translating ambiguous operational bottlenecks into clear technical specifications and pragmatic solutions.',
  },
  {
    title: 'Team Collaboration',
    icon: 'groups',
    description:
      'Working closely with stakeholders, analysts, and fellow engineers to deliver cohesive software.',
  },
  {
    title: 'Technical Leadership',
    icon: 'engineering',
    description:
      'Leading development teams on selected initiatives and contributing to high-level architectural decisions.',
  },
];

export const ENGINEERING_STAGES: EngineeringStage[] = [
  {
    eyebrow: 'STAGE 01 · DISCOVERY & RISK',
    title: 'Understand the Business & Risk Context',
    description:
      'Before choosing frameworks or writing code, I map out the operational workflow, department handoffs, and regulatory or contractual constraints.',
    example:
      'On the Airport Passenger Assistance Initiative, I advised the committee to verify security authority clearance for externally sourced equipment before signing supplier contracts—helping prevent potential contractual penalties.',
  },
  {
    eyebrow: 'STAGE 02 · ARCHITECTURE & DATA',
    title: 'Design Practical Architecture & Data',
    description:
      'I favor clean, maintainable architectures and normalized relational schemas over unnecessary complexity, matching the solution to the actual operational need.',
    example:
      'For AirBot, I designed a custom keyword tokenization, pre-indexing, and relevance-ranking retrieval flow inside Botpress rather than introducing an LLM—keeping support deterministic and domain-restricted.',
  },
  {
    eyebrow: 'STAGE 03 · EXECUTION & LEADERSHIP',
    title: 'Build Hands-On & Guide the Team',
    description:
      'Whether working as a sole developer, collaborating on backend integrations, or leading a full-stack team, I stay close to the codebase and technical decisions.',
    example:
      'On EgyptAir Ground Services, I lead the development team while participating directly in .NET and Angular architecture, code implementation, and technical coordination.',
  },
  {
    eyebrow: 'STAGE 04 · CUTOVER & RELIABILITY',
    title: 'Controlled Cutover & Production Reliability',
    description:
      'Enterprise software must transition into production without disrupting daily employee or operational workflows.',
    example:
      'When rebuilding the PS EgyptAir Payroll Portal in ASP.NET Core MVC, I kept the legacy WebForms system running during testing and executed a controlled night cutover with minimal disruption.',
  },
];
