export interface CaseStudyDetail {
  id: number;
  short: string;
  eyebrow: string;
  title: string;
  status: string;
  statusClass: string;
  summary: string;
  role: string;
  stack: string[];
  problem: string;
  solution: string;
  bullets: string[];
  impact: string;
  note: string;
}

export interface ProjectSummary {
  id: number;
  short: string;
}

export const CASE_STUDIES: CaseStudyDetail[] = [
  {
    id: 1,
    short: '01 · NDC Migration',
    eyebrow: 'PROJECT 01 · ENTERPRISE INTEGRATION',
    title: 'GDS to Altea NDC Migration',
    status: 'Completed contribution',
    statusClass: 'bg-secondary-container text-primary border border-primary',
    summary:
      "Contributed to modernizing EgyptAir's distribution integration architecture by implementing direct communication between Amadeus and internal company systems.",
    role: 'Backend Integration Developer (Collaborative)',
    stack: ['.NET', 'REST API', 'XML Payloads'],
    problem:
      'Distribution communication relied on an external intermediary data relay path between Amadeus and internal company systems, with the previous agent setup process taking approximately 2–3 days.',
    solution:
      'Modernized the integration path by establishing direct REST-based communication with XML payloads between Amadeus and internal company systems, eliminating the intermediary relay.',
    bullets: [
      "Developed the backend integration on the company's side.",
      'Implemented REST-based communication using XML payloads.',
      'Contributed collaboratively with another developer to the integration of flight, meal, and seat package bundling.',
      'Helped eliminate the previous intermediary data relay path between Amadeus and EgyptAir.',
    ],
    impact:
      'Overall project outcome: the broader migration reduced the agent setup process from approximately 2–3 days to less than one hour.',
    note:
      'Collaborative migration effort: did not independently develop the entire migration, dynamic pricing engine, or agent configuration dashboard.',
  },
  {
    id: 2,
    short: '02 · AirBot',
    eyebrow: 'PROJECT 02 · INTERNAL IT HELPDESK AUTOMATION',
    title: 'AirBot',
    status: 'Deployed / In Use',
    statusClass: 'bg-success-container text-on-success-container border border-success',
    summary:
      'Designed and independently developed an internal IT helpdesk chatbot to help employees resolve technical issues and access internal support.',
    role: 'Sole Developer & Solution Designer',
    stack: ['Botpress', 'Custom Indexing', 'Tokenization', 'Rule-Based Flows'],
    problem:
      'Employees needed a domain-restricted self-service channel to search internal technical knowledge bases, resolve common device issues, and track support tickets.',
    solution:
      'Built a deterministic, rule-based conversational assistant in Botpress backed by custom keyword tokenization, pre-indexing, relevance ranking, and integrated ticket workflows.',
    bullets: [
      'Domain-restricted technical support for employee devices.',
      'Knowledge base search across internal files and master data with pre-indexed keyword tokenization and relevance ranking.',
      'Automated ticket creation with device-type information when an issue cannot be resolved.',
      'Ticket status and progress tracking for employees.',
    ],
    impact:
      'Deployed and actively in use internally, giving employees structured self-service troubleshooting and transparent ticket tracking.',
    note:
      'Important: AirBot is rule-based with custom indexing and keyword retrieval—it is NOT LLM-powered or generative AI.',
  },
  {
    id: 3,
    short: '03 · Payroll Portal',
    eyebrow: 'PROJECT 03 · LEGACY APPLICATION MODERNIZATION',
    title: 'PS EgyptAir Payroll Portal',
    status: 'Completed / Rebuilt',
    statusClass: 'bg-secondary-container text-primary border border-primary',
    summary:
      'Rebuilt a legacy employee payroll portal from the ground up, modernizing both the application architecture and its underlying database structure.',
    role: 'Sole Developer',
    stack: ['ASP.NET Core MVC', 'C#', 'Microsoft SQL Server', 'Data Migration'],
    problem:
      'The legacy ASP.NET WebForms portal and its database were outdated, poorly structured, lacked proper table relationships, and had security weaknesses.',
    solution:
      'Rebuilt the entire application in ASP.NET Core MVC with a redesigned relational database schema, migrated existing data, tested in parallel on a test server, and executed a night production cutover.',
    bullets: [
      'Rebuilt the old ASP.NET WebForms application using ASP.NET Core MVC.',
      'Designed the complete UI/UX and developed backend functionality.',
      'Redesigned the legacy database schema from scratch and migrated existing data.',
      'Improved application structure and security, and managed a controlled night deployment.',
    ],
    impact:
      'Transitioned cleanly into production at night while keeping the old system operational during development, minimizing employee disruption.',
    note:
      'Important: The application displays employee payslips and provides administrative management—it does NOT calculate employee salaries.',
  },
  {
    id: 4,
    short: '04 · Evaluation',
    eyebrow: 'PROJECT 04 · ENTERPRISE HR APPLICATION',
    title: 'Employee Performance Evaluation System',
    status: 'Enterprise HR System',
    statusClass: 'bg-surface-container-high text-on-surface-variant border border-outline',
    summary:
      'Contributed to engineering an employee performance evaluation system that digitizes hierarchical employee assessments and connects evaluation outcomes to monthly salary calculation inputs.',
    role: 'Technical Implementation & System Engineering',
    stack: ['MVC'],
    problem:
      'Employee evaluations across organizational reporting lines needed standardized assessment criteria, consistent scoring, and structured linkage to monthly salary calculation inputs.',
    solution:
      'Engineered an MVC application modeling organizational reporting hierarchies so managers evaluate direct reports against standardized levels (Excellent, Very Good, Good, Average, Poor) with automatic scoring and dashboard monitoring.',
    bullets: [
      'Hierarchical evaluation aligned with organizational reporting lines.',
      'Standardized evaluation criteria across five rating levels with automatic scoring.',
      'Evaluation outcomes feed into monthly salary calculation inputs.',
      'Dashboard for monitoring employee evaluations and monthly results.',
    ],
    impact:
      'Digitizes hierarchical assessment workflows and provides structured monthly evaluation inputs for payroll calculation processes.',
    note:
      'Worked alongside an administrative counterpart who coordinated requirements and operational information.',
  },
  {
    id: 5,
    short: '05 · AirReports',
    eyebrow: 'PROJECT 05 · DESKTOP ENGINEERING TOOL',
    title: 'AirReports Optimizer',
    status: 'In Production',
    statusClass: 'bg-success-container text-on-success-container border border-success',
    summary:
      'Designed and developed a standalone Windows desktop application that optimizes scanned PDF reports to reduce file sizes and simplify document sharing.',
    role: 'Sole Developer (UI/UX & Full WPF Implementation)',
    stack: ['.NET 8', 'WPF', 'Python', 'pdf-diet (Apache 2.0)', 'PyInstaller'],
    problem:
      'Large scanned PDF reports were cumbersome to share internally, and employees could not be expected to install Python or configure CLI tools manually.',
    solution:
      'Built a .NET 8 WPF desktop application that bundles the open-source pdf-diet (Apache 2.0) Python optimization engine via PyInstaller into a simple, zero-setup employee interface.',
    bullets: [
      'Compresses scanned PDF reports while maintaining the PDF output format.',
      'Integrates the Python-based pdf-diet engine via PyInstaller directly inside the desktop app.',
      'Zero manual Python installation or configuration required for end users.',
      'Simple, employee-focused Windows desktop interface.',
    ],
    impact:
      'Actively used in the workplace. Verified test result: reduced a 20.97 MB scanned PDF to 4.40 MB (approximately 79% smaller).',
    note: 'Sole developer responsible for both UI/UX design and full WPF engineering.',
  },
  {
    id: 6,
    short: '06 · Deep Clean',
    eyebrow: 'PROJECT 06 · AIRCRAFT CLEANING MANAGEMENT',
    title: 'Deep Clean',
    status: 'In Production',
    statusClass: 'bg-success-container text-on-success-container border border-success',
    summary:
      'Contributed to developing an aircraft cleaning management system designed to track cleaning operations across the fleet.',
    role: 'Backend Developer & UI/UX Designer (Team Contribution)',
    stack: ['.NET (Backend)', 'UI/UX Design', 'Angular (Team)'],
    problem:
      'Fleet aircraft cleaning operations required real-time operational tracking of cleaning status, crew responsibility, progress, and incident notes.',
    solution:
      'Collaborated within a development team on a .NET and Angular system providing end-to-end visibility of aircraft cleaning workflows.',
    bullets: [
      'Aircraft cleaning status tracking and progress monitoring.',
      'Employee and crew responsibility tracking.',
      'Operational notes and incident reporting.',
      'Responsible for backend development (.NET) and UI/UX design.',
    ],
    impact:
      'Currently in production, giving operations teams end-to-end visibility into fleet cleaning progress.',
    note:
      'Scope boundary: Worked as part of a team; responsible for .NET backend and UI/UX design—did NOT implement the Angular frontend.',
  },
  {
    id: 7,
    short: '07 · HR Recruitment',
    eyebrow: 'PROJECT 07 · RECRUITMENT PLATFORM REDESIGN',
    title: 'HR Holding Recruitment Portal',
    status: 'Planning',
    statusClass: 'bg-surface-container-high text-on-surface-variant border border-outline',
    summary:
      'Responsible for a planned redesign and modernization of the HR Holding recruitment portal.',
    role: 'Full Project Ownership (Planning & Technical Approach)',
    stack: ['Planning Stage', 'Conceptual Workflow'],
    problem:
      'The existing HR Holding recruitment portal requires a structured redesign and modernization.',
    solution:
      'Defining the conceptual recruitment journey and technical approach prior to implementation.',
    bullets: [
      'Full project ownership during planning and technical approach definition.',
      'Mapping the conceptual journey: Candidate → Application → Recruitment Process → HR Management.',
      'Implementation has not started yet.',
    ],
    impact:
      'Planning-stage initiative; architecture and technology stack will be finalized before development begins.',
    note: 'Planning-stage initiative: conceptual workflow only, not an implemented system.',
  },
  {
    id: 8,
    short: '08 · Ground Services',
    eyebrow: 'PROJECT 08 · CORPORATE WEBSITE & DASHBOARD',
    title: 'EgyptAir Ground Services',
    status: 'In Development',
    statusClass: 'bg-warning-container text-on-warning-container border border-warning',
    summary:
      'Leading the development team working on a full-stack corporate website and management dashboard for EgyptAir Ground Services.',
    role: 'Team Lead & Hands-On Full Stack Developer',
    stack: ['.NET', 'Angular', 'Team Leadership', 'System Architecture'],
    problem:
      'EgyptAir Ground Services needed a modern public-facing corporate website paired with an administrative dashboard to manage website content and data.',
    solution:
      'Leading a full-stack .NET and Angular implementation covering both the public corporate presence and the internal management dashboard.',
    bullets: [
      'Leading the development team and coordinating implementation.',
      'Participating in architecture definition and technical decision-making.',
      'Contributing directly to hands-on .NET and Angular code development.',
      'UI/UX design is completed; development is currently in progress.',
    ],
    impact: 'Active build phase—not yet deployed or complete.',
    note:
      'Combines hands-on full-stack coding with team leadership and architectural coordination.',
  },
  {
    id: 9,
    short: '09 · Sky Care',
    eyebrow: 'PROJECT 09 · AIRCRAFT FIRST AID KIT TRACKING',
    title: 'Sky Care',
    status: 'Pre-development / Master Data Collection',
    statusClass: 'bg-surface-container-high text-on-surface-variant border border-outline',
    summary:
      'Originated and designed a tracking solution to improve the visibility and accountability of aircraft first-aid kits throughout their operational lifecycle.',
    role: 'Original Idea Owner, System Analysis, Architecture & UI/UX Design',
    stack: ['QR-Code Workflow', 'System Analysis', 'Architecture', 'UI/UX Design'],
    problem:
      'Aircraft first-aid kits pass through Preventive Medicine, Security, and Cabin Crew without unified QR-based accountability or movement audit trails.',
    solution:
      'Designed a QR-code-based kit tracking system covering identification, handover/receipt records, location visibility, missing/damaged reporting, and replacement workflows.',
    bullets: [
      'Original idea owner, system analyst, architect, and complete UI/UX designer.',
      'QR-code lifecycle connecting Preventive Medicine, Security, and Cabin Crew.',
      'Planned capabilities: kit tracking, handover records, missing/damaged reporting, and audit trails.',
    ],
    impact:
      'UI/UX design is completed; master data collection is currently underway before software development begins.',
    note:
      'Pre-development stage: planned capabilities are designed, not yet implemented in software.',
  },
  {
    id: 10,
    short: '10 · Airport Committee',
    eyebrow: 'PROJECT 10 · TECHNICAL COMMITTEE & STRATEGIC DECISION SUPPORT',
    title: 'Airport Passenger Assistance Initiative',
    status: 'Ongoing committee involvement',
    statusClass: 'bg-secondary-container text-primary border border-primary',
    summary:
      "Selected to represent the Development Department's technical perspective within a high-level company committee overseeing an external airport passenger assistance system initiative.",
    role: 'Technical Committee Member & Advisor (Not Developer or Owner)',
    stack: ['Technical Evaluation', 'Risk Assessment', 'Regulatory Advisory'],
    problem:
      'An external airport passenger assistance system initiative required technical, operational, and regulatory risk evaluation before signing supplier contracts.',
    solution:
      'Advised the General Manager of Development on technical and operational decisions, applying prior experience with Cairo Airport Company and Egyptian Customs Authority.',
    bullets: [
      'Advising the General Manager on technical and operational decisions.',
      'Evaluating technical risks and identifying potential operational/regulatory obstacles.',
      "Identified the need to obtain Egyptian security authorities' position on externally sourced equipment before signing supplier contracts.",
    ],
    impact:
      'Helped prevent potential contractual penalties if externally sourced equipment could not receive required airport entry approval.',
    note:
      'Important: Technical committee member and advisor only—NOT the developer or owner of the external passenger assistance system.',
  },
];
