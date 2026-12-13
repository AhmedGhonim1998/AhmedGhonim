export type ExperienceFilter = 'all' | 'delivered' | 'active' | 'planning';

export interface ExperienceFilterOption {
  value: ExperienceFilter;
  label: string;
}

export interface ProfessionalMilestone {
  index: string;
  date: string;
  title: string;
  org: string;
  description: string;
  circleClass: string;
  indexClass: string;
  cardClass: string;
  dateClass: string;
  icon?: string;
}

export interface Responsibility {
  icon: string;
  label: string;
}

export interface ExperienceProject {
  number: string;
  category: string;
  title: string;
  status: string;
  statusClass: string;
  filter: Exclude<ExperienceFilter, 'all'>;
  role: string;
  description: string;
  note?: string;
  noteClass?: string;
  tags: string[];
}

export interface EarlyPosition {
  title: string;
  company: string;
  period: string;
  summary: string;
  bullets: string[];
}

export const EXPERIENCE_FILTERS: ExperienceFilterOption[] = [
  { value: 'all', label: 'All (10)' },
  { value: 'delivered', label: 'Production / Delivered' },
  { value: 'active', label: 'In Development' },
  { value: 'planning', label: 'Planning & Advisory' },
];

export const PROFESSIONAL_MILESTONES: ProfessionalMilestone[] = [
  {
    index: '01',
    date: 'JANUARY 2021',
    title: 'IT Engineer',
    org: 'Abdullah Al-Othaim Leisure',
    description: 'Multi-site venue infrastructure & operations',
    circleClass: 'bg-surface-container-low border border-outline-variant',
    indexClass: 'text-outline',
    cardClass: 'bg-surface-container-low border border-outline-variant',
    dateClass: 'text-outline',
  },
  {
    index: '02',
    date: 'MAY 2022',
    title: 'Systems Engineer',
    org: 'MA Anderson',
    description: 'Egypt launch & Cairo Airport branch IT systems',
    circleClass: 'bg-surface-container-low border border-outline-variant',
    indexClass: 'text-outline',
    cardClass: 'bg-surface-container-low border border-outline-variant',
    dateClass: 'text-outline',
  },
  {
    index: '03',
    date: 'JULY 2023',
    title: 'Full Stack Software Engineer',
    org: 'EgyptAir',
    description: '.NET, Angular, SQL Server & enterprise integrations',
    circleClass: 'bg-secondary-container border-2 border-primary',
    indexClass: 'text-primary',
    cardClass: 'bg-surface-container border border-primary/60',
    dateClass: 'text-primary',
  },
  {
    index: '04',
    date: 'PRESENT',
    title: 'Enterprise & Tech Leadership',
    org: 'EgyptAir',
    description: 'Architecture, team lead & committee advisory',
    circleClass: 'bg-primary-container border-2 border-primary',
    indexClass: 'text-on-primary-container',
    cardClass: 'bg-surface-container border border-primary',
    dateClass: 'text-primary',
    icon: 'trending_up',
  },
];

export const EGYPTAIR_RESPONSIBILITIES: Responsibility[] = [
  { icon: 'domain', label: 'Enterprise Application Development' },
  { icon: 'dns', label: 'Backend Engineering' },
  { icon: 'account_tree', label: 'System Architecture' },
  { icon: 'web', label: 'Frontend Development' },
  { icon: 'database', label: 'Database Design' },
  { icon: 'engineering', label: 'Technical Leadership' },
  { icon: 'fact_check', label: 'Technical Decision Support' },
  { icon: 'groups', label: 'Cross-functional Collaboration' },
];

export const EGYPTAIR_PROJECTS: ExperienceProject[] = [
  {
    number: '01',
    category: 'Enterprise Integration',
    title: 'GDS to Altea NDC Migration',
    status: 'Completed Contribution',
    statusClass: 'bg-secondary-container text-primary border border-primary',
    filter: 'delivered',
    role: 'Backend Integration Developer / Team Contributor',
    description:
      'Contributed to direct REST/XML communication between Amadeus and internal systems, collaborating with another developer on flight, meal, and seat bundling to replace an external intermediary relay.',
    note: 'Overall project outcome: agent setup reduced from ~2–3 days to under 1 hour (team migration outcome, not individual ownership of pricing or dashboard).',
    noteClass: 'text-outline',
    tags: ['REST API', 'XML Payloads', 'NDC Integration'],
  },
  {
    number: '02',
    category: 'Internal IT Helpdesk',
    title: 'AirBot — Internal IT Helpdesk',
    status: 'Deployed / In Use',
    statusClass: 'bg-success-container text-on-success-container border border-success',
    filter: 'delivered',
    role: 'Sole Developer',
    description:
      'Designed and independently developed an internal rule-based technical support chatbot with custom tokenization, pre-indexing, keyword matching, relevance ranking, and ticket creation/tracking workflows.',
    note: 'Rule-based retrieval and conversational flows (not an LLM-powered assistant).',
    noteClass: 'text-outline',
    tags: ['Botpress', 'Custom Indexing', 'Rule-Based Flows'],
  },
  {
    number: '03',
    category: 'Legacy Modernization',
    title: 'PS EgyptAir Payroll Portal',
    status: 'Completed / Rebuilt',
    statusClass: 'bg-secondary-container text-primary border border-primary',
    filter: 'delivered',
    role: 'Sole Developer',
    description:
      'Rebuilt the legacy ASP.NET WebForms portal from scratch, redesigned the SQL Server schema, migrated existing data, designed the UI/UX, improved security, and executed a controlled night cutover.',
    note: 'Displays payslips and supports administrative management; does not calculate salaries.',
    noteClass: 'text-outline',
    tags: ['ASP.NET Core MVC', 'C#', 'SQL Server'],
  },
  {
    number: '04',
    category: 'Enterprise HR System',
    title: 'Employee Performance Evaluation System',
    status: 'Enterprise HR',
    statusClass: 'bg-surface-container-high text-on-surface-variant border border-outline',
    filter: 'delivered',
    role: 'Technical Implementation & System Engineering',
    description:
      'Developed a hierarchical evaluation workflow with standardized criteria, automated scoring, monitoring dashboards, and integration into monthly salary calculation inputs alongside an administrative coordinator.',
    tags: ['MVC', 'Workflow & Scoring'],
  },
  {
    number: '05',
    category: 'Desktop Engineering Tool',
    title: 'AirReports Optimizer',
    status: 'In Production',
    statusClass: 'bg-success-container text-on-success-container border border-success',
    filter: 'delivered',
    role: 'Sole Developer',
    description:
      'Designed and built a standalone Windows desktop app bundling the open-source pdf-diet engine via PyInstaller so employees optimize scanned PDFs with zero Python setup.',
    note: 'Verified result: 20.97 MB → 4.40 MB (~79% reduction while preserving PDF format).',
    noteClass: 'text-success tabular-nums',
    tags: ['.NET 8', 'WPF', 'Python / pdf-diet', 'PyInstaller'],
  },
  {
    number: '06',
    category: 'Aviation Operations',
    title: 'Deep Clean — Aircraft Cleaning',
    status: 'In Production',
    statusClass: 'bg-success-container text-on-success-container border border-success',
    filter: 'delivered',
    role: 'Backend Developer & UI/UX Designer',
    description:
      'Worked within a development team on an end-to-end aircraft cleaning tracking system covering cleaning status, crew responsibilities, progress, notes, and incidents. (Angular frontend implemented by teammates.)',
    tags: ['.NET (Backend)', 'UI/UX Design', 'Angular (Team)'],
  },
  {
    number: '07',
    category: 'HR Modernization',
    title: 'HR Holding Recruitment Portal',
    status: 'Planning',
    statusClass: 'bg-surface-container-high text-on-surface-variant border border-outline',
    filter: 'planning',
    role: 'Full Project Owner',
    description:
      'Leading the planned redesign and modernization of the recruitment portal—currently defining requirements and the technical approach prior to implementation.',
    tags: ['Planning Stage', 'Requirements & Approach'],
  },
  {
    number: '08',
    category: 'Web & Admin Platform',
    title: 'EgyptAir Ground Services',
    status: 'In Development',
    statusClass: 'bg-warning-container text-on-warning-container border border-warning',
    filter: 'active',
    role: 'Team Lead & Hands-on Full Stack Developer',
    description:
      'Leading the development team, defining architecture, and contributing directly to backend and frontend code for a corporate website and administrative dashboard. UI/UX design is completed; implementation is ongoing.',
    tags: ['.NET', 'Angular', 'Team Lead'],
  },
  {
    number: '09',
    category: 'Aviation Safety Concept',
    title: 'Sky Care — First Aid Kit Tracking',
    status: 'Pre-development',
    statusClass: 'bg-surface-container-high text-on-surface-variant border border-outline',
    filter: 'planning',
    role: 'Original Idea Owner, System Architect & UI/UX Designer',
    description:
      'Designed a QR-code-based kit tracking concept and UI/UX across Preventive Medicine, Security, and Cabin Crew—covering planned handovers, damage reporting, maintenance, and audit trails. Master data collection is underway.',
    tags: ['System Architecture', 'UI/UX Completed'],
  },
  {
    number: '10',
    category: 'Technical Advisory',
    title: 'Airport Passenger Assistance Initiative',
    status: 'Committee Advisory',
    statusClass: 'bg-secondary-container text-primary border border-primary',
    filter: 'planning',
    role: 'Technical Committee Member / Technical Advisor',
    description:
      'Selected by the General Manager of Development to advise on technical, regulatory, operational, and contractual risks—identifying the need to verify security approvals for imported equipment before signing supplier contracts.',
    tags: ['Technical Advisory', 'Risk Evaluation'],
  },
];

export const EARLY_TAGS: string[] = [
  'Network infrastructure',
  'Systems deployment',
  'IT operations',
  'Vendor coordination',
  'Technical troubleshooting',
  'Multi-site environments',
  'Operational collaboration',
];

export const EARLY_POSITIONS: EarlyPosition[] = [
  {
    title: 'Systems Engineer',
    company: 'MA Anderson (Gulf-British Courier)',
    period: 'May 2022 — June 2023',
    summary:
      "Contributed to establishing the company's IT infrastructure during its Egypt launch and managed technology operations supporting the Cairo Airport branch.",
    bullets: [
      'Network deployment and structured cabling.',
      'End-user device deployment.',
      'IT systems and infrastructure management.',
      'ISP and external vendor coordination.',
      'Support for secure communication infrastructure serving international courier operations.',
    ],
  },
  {
    title: 'IT Engineer',
    company: 'Abdullah Al-Othaim Leisure',
    period: 'Jan 2021 — Jan 2022',
    summary:
      'Managed IT infrastructure and technical operations across multiple entertainment venues (Xtreme Zone, Snow City, Faby Land, Xtreme Land).',
    bullets: [
      'Managed infrastructure across City Stars, Dandy Mall, and Open Air Mall Madinaty.',
      'Structured cabling, network setup, and surveillance camera systems.',
      'Entertainment hardware and software operations.',
      'Vendor sourcing, technical evaluations, and cost comparison reports for management.',
    ],
  },
];
