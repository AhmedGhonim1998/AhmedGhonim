export type SkillFilter = 'all' | 'frontend' | 'backend' | 'databases' | 'architecture';

export type SkillDomain = Exclude<SkillFilter, 'all'>;

export interface SkillEntry {
  name: string;
  tier: 'Primary' | 'Supporting';
  description: string;
  tags?: string[];
}

export interface SkillDomainCard {
  domain: Exclude<SkillDomain, 'architecture'>;
  icon: string;
  title: string;
  countLabel: string;
  entries: SkillEntry[];
  usedIn: string;
  inspectTech: string;
}

export interface EngineeringCapability {
  icon: string;
  title: string;
  tag: string;
  description: string;
  appliedIn: string;
}

export interface TechProject {
  id: string;
  name: string;
  role: string;
  detail: string;
}

export interface TechTab {
  key: string;
  label: string;
  projects: TechProject[];
}

export interface SkillFilterOption {
  value: SkillFilter;
  label: string;
}

export const SKILL_FILTERS: SkillFilterOption[] = [
  { value: 'all', label: 'All Capabilities' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend & Desktop' },
  { value: 'databases', label: 'Databases' },
  { value: 'architecture', label: 'Architecture & Leadership' },
];

export const SKILL_DOMAIN_CARDS: SkillDomainCard[] = [
  {
    domain: 'frontend',
    icon: 'web',
    title: 'Frontend',
    countLabel: '2 TECHNOLOGIES',
    usedIn: 'Used in: Ground Services, UI/UX',
    inspectTech: 'Angular',
    entries: [
      {
        name: 'Angular',
        tier: 'Primary',
        description:
          'Enterprise SPAs, TypeScript architecture, RxJS streams, and role-based administrative dashboards.',
      },
      {
        name: 'React',
        tier: 'Supporting',
        description: 'Component-driven web interfaces and interactive frontend exploration.',
      },
    ],
  },
  {
    domain: 'backend',
    icon: 'dns',
    title: 'Backend & Desktop',
    countLabel: '5 TECHNOLOGIES',
    usedIn: 'Used in: NDC, Payroll, Optimizer',
    inspectTech: '.NET',
    entries: [
      {
        name: 'C# & .NET',
        tier: 'Primary',
        description:
          'ASP.NET Core MVC, REST/XML enterprise integrations, backend services, and .NET 8 WPF desktop apps.',
      },
      {
        name: 'Supporting Stack',
        tier: 'Supporting',
        description: 'Service APIs, backend experimentation, and cross-ecosystem tooling.',
        tags: ['Java', 'Spring Boot', 'Node.js'],
      },
    ],
  },
  {
    domain: 'databases',
    icon: 'database',
    title: 'Databases',
    countLabel: '4 DATA STORES',
    usedIn: 'Used in: Payroll Portal, HR Systems',
    inspectTech: 'SQL Server',
    entries: [
      {
        name: 'Microsoft SQL Server',
        tier: 'Primary',
        description:
          'Relational schema redesign from scratch, normalized foreign-key relationships, legacy data migration, and query indexing.',
      },
      {
        name: 'Supporting Stores',
        tier: 'Supporting',
        description: 'Relational and document-oriented storage for personal projects and prototypes.',
        tags: ['PostgreSQL', 'MongoDB', 'Firebase'],
      },
    ],
  },
];

export const ENGINEERING_CAPABILITIES: EngineeringCapability[] = [
  {
    icon: 'hub',
    title: 'Enterprise Integration & APIs',
    tag: 'REST · XML',
    description:
      'Implementing direct company-side backend integrations with external aviation platforms, eliminating intermediary relay paths and supporting structured multi-service payloads.',
    appliedIn: 'Applied in: GDS to Altea NDC Migration',
  },
  {
    icon: 'upgrade',
    title: 'Legacy Modernization & Cutover',
    tag: 'MVC · Migration',
    description:
      'Rebuilding outdated WebForms applications from the ground up with clean relational schemas, controlled data migration, and low-disruption production night cutovers.',
    appliedIn: 'Applied in: PS EgyptAir Payroll Portal',
  },
  {
    icon: 'groups',
    title: 'Team Leadership & Architecture',
    tag: 'Lead · Hands-On',
    description:
      'Leading full-stack .NET and Angular teams on selected initiatives—defining technical architecture, contributing directly to code, and guiding implementation decisions.',
    appliedIn: 'Applied in: EgyptAir Ground Services',
  },
  {
    icon: 'fact_check',
    title: 'Workflow Design & Risk Advisory',
    tag: 'Analysis · Advisory',
    description:
      'Translating multi-department operational processes into structured software workflows (QR lifecycle tracking, non-LLM helpdesk indexing) and advising committees on technical and regulatory risks.',
    appliedIn: 'Applied in: AirBot · Sky Care · Airport Committee',
  },
];

export const TECH_TABS: TechTab[] = [
  {
    key: '.NET',
    label: '.NET & C#',
    projects: [
      {
        id: '01',
        name: 'GDS to Altea NDC Migration',
        role: 'Backend Integration Developer (Collaborative)',
        detail:
          'Implemented company-side REST/XML communication between Amadeus and internal systems, collaborating on flight, meal, and seat bundling.',
      },
      {
        id: '03',
        name: 'PS EgyptAir Payroll Portal',
        role: 'Sole Developer (ASP.NET Core MVC)',
        detail:
          'Rebuilt the legacy WebForms portal from scratch with a redesigned relational database and controlled night cutover.',
      },
      {
        id: '06',
        name: 'Deep Clean',
        role: 'Backend Developer & UI/UX Designer',
        detail:
          'Developed .NET backend services and UI/UX design for fleet aircraft cleaning operations (Angular frontend handled by teammates).',
      },
      {
        id: '08',
        name: 'EgyptAir Ground Services',
        role: 'Team Lead & Hands-On Full Stack Developer',
        detail:
          'Leading a .NET and Angular build for the corporate website and its administrative management dashboard (In Development).',
      },
    ],
  },
  {
    key: 'Angular',
    label: 'Angular',
    projects: [
      {
        id: '08',
        name: 'EgyptAir Ground Services',
        role: 'Team Lead & Hands-On Full Stack Developer',
        detail:
          'Leading the Angular + .NET architecture and implementation for the public website and administrative dashboard.',
      },
      {
        id: '06',
        name: 'Deep Clean (Team Context)',
        role: 'Backend Developer & UI/UX Designer',
        detail:
          'Designed UI/UX and backend APIs in .NET supporting the Angular frontend built by teammates.',
      },
    ],
  },
  {
    key: 'SQL Server',
    label: 'SQL Server',
    projects: [
      {
        id: '03',
        name: 'PS EgyptAir Payroll Portal',
        role: 'Sole Developer & Database Redesign',
        detail:
          'Replaced poorly structured legacy tables with a normalized relational schema, migrated existing data, and executed production cutover.',
      },
      {
        id: '04',
        name: 'Employee Performance Evaluation System',
        role: 'Technical Implementation & System Engineering',
        detail:
          'Engineered hierarchical evaluation workflows and automatic scoring connected to monthly salary calculation inputs.',
      },
    ],
  },
  {
    key: 'Botpress',
    label: 'Botpress & Indexing',
    projects: [
      {
        id: '02',
        name: 'AirBot — Internal IT Helpdesk Chatbot',
        role: 'Sole Developer & Solution Designer',
        detail:
          'Built with Botpress using custom keyword tokenization, pre-indexing, relevance ranking, and rule-based ticket flows (non-LLM).',
      },
    ],
  },
  {
    key: 'WPF',
    label: '.NET 8 WPF & Python',
    projects: [
      {
        id: '05',
        name: 'AirReports Optimizer',
        role: 'Sole Developer (.NET 8 WPF + PyInstaller)',
        detail:
          'Standalone Windows desktop tool bundling pdf-diet (Apache 2.0), verified reducing a 20.97 MB scanned PDF to 4.40 MB (~79% smaller).',
      },
    ],
  },
];
