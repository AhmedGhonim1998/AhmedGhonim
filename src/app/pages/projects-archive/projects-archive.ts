import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Navbar } from '../../sharedComponents/navbar/navbar';
import { Footer } from '../../sharedComponents/footer/footer';
import { ArchiveHeaderSection } from './archive-header-section/archive-header-section';
import { ArchiveGridSection } from './archive-grid-section/archive-grid-section';
import { LanguageService } from '../../i18n/language.service';

export type CaseFilter = 'all' | 'production' | 'completed' | 'development' | 'planning' | 'committee';

export interface ArchiveCaseStudy {
  category: Exclude<CaseFilter, 'all'>;
  label: string;
  heading: string;
  modalTitle: string;
  status: string;
  statusClass: string;
  role: string;
  cardDescription: string;
  problem: string;
  solution: string;
  contribution: string;
  impact: string;
  cardStack: string[];
  stack: string[];
}

export interface ArchiveCaseStudyItem {
  case: ArchiveCaseStudy;
  index: number;
}

@Component({
  selector: 'app-projects-archive',
  imports: [Navbar, Footer, ArchiveHeaderSection, ArchiveGridSection],
  templateUrl: './projects-archive.html',
  styleUrl: './projects-archive.css',
  encapsulation: ViewEncapsulation.None,
})
export class ProjectsArchivePage implements AfterViewInit {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly i18n = inject(LanguageService);
  private revealObserver?: IntersectionObserver;
  private readonly prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  readonly activeFilter = signal<CaseFilter>('all');

  readonly caseStudies: ArchiveCaseStudy[] = [
    {
      category: 'completed',
      label: '01 · Enterprise Integration',
      heading: 'GDS to Altea NDC Migration',
      modalTitle: '01 — GDS to Altea NDC Migration',
      status: 'Completed contribution',
      statusClass: 'bg-secondary-container text-primary border border-primary',
      role: 'My Role: Backend Integration Developer (Collaborative)',
      cardDescription: "Contributed to modernizing EgyptAir's distribution integration architecture by implementing direct REST/XML communication between Amadeus and internal company systems.",
      problem: "Distribution communication relied on an external intermediary data relay path between Amadeus and internal company systems, with agent setup taking approximately 2–3 days.",
      solution: "Contributed to modernizing EgyptAir's distribution integration architecture by implementing direct REST-based communication using XML payloads between Amadeus and internal systems.",
      contribution: "Developed the backend integration on the company's side, implemented REST/XML communication, collaborated with another developer on flight, meal, and seat package bundling, and helped eliminate the intermediary relay path.",
      impact: 'Overall project outcome: the broader migration reduced the agent setup process from approximately 2–3 days to less than one hour.',
      cardStack: ['.NET', 'REST / XML'],
      stack: ['.NET', 'REST API', 'XML Payloads', 'NDC Integration'],
    },
    {
      category: 'production',
      label: '02 · Internal IT Helpdesk Automation',
      heading: 'AirBot',
      modalTitle: '02 — AirBot',
      status: 'Deployed / In Use',
      statusClass: 'bg-success-container text-on-success-container border border-success',
      role: 'My Role: Sole Developer & Solution Designer',
      cardDescription: 'Designed and independently developed an internal IT helpdesk chatbot using Botpress, custom keyword tokenization, pre-indexing, and rule-based flows (not LLM-powered).',
      problem: 'Employees needed a fast, domain-restricted way to resolve common technical issues, search internal knowledge base files, and track support tickets.',
      solution: 'Designed and independently developed a rule-based IT helpdesk chatbot using Botpress with custom keyword tokenization, pre-indexing, relevance ranking, and integrated ticket creation and tracking (non-LLM).',
      contribution: 'Sole developer responsible for solution architecture, custom knowledge base indexing and keyword retrieval, domain-restricted support flows, device-type tracking, and ticket escalation workflows.',
      impact: 'Deployed and actively in use, enabling employees to self-resolve common issues or submit and track support requests with device context.',
      cardStack: ['Botpress', 'Rule-Based', 'Custom Indexing'],
      stack: ['Botpress', 'Custom Indexing', 'Tokenization', 'Rule-Based Flows'],
    },
    {
      category: 'completed',
      label: '03 · Legacy Application Modernization',
      heading: 'PS EgyptAir Payroll Portal',
      modalTitle: '03 — PS EgyptAir Payroll Portal',
      status: 'Completed / Rebuilt',
      statusClass: 'bg-secondary-container text-primary border border-primary',
      role: 'My Role: Sole Developer',
      cardDescription: 'Rebuilt a legacy employee payslip viewing portal from the ground up with ASP.NET Core MVC, redesigned database schema, data migration, and night production cutover.',
      problem: 'The legacy ASP.NET WebForms portal and its underlying database were outdated, poorly structured, lacked proper table relationships, and had security weaknesses.',
      solution: 'Rebuilt the portal from the ground up using ASP.NET Core MVC with a redesigned relational database schema, migrated existing data, and executed a controlled night cutover while keeping the old system operational during testing.',
      contribution: 'Sole developer: designed the complete UI/UX, built the backend and administrative management features, redesigned the database schema from scratch, migrated legacy data, and managed production cutover. (Displays payroll information; does not calculate salaries.)',
      impact: 'Completed and transitioned smoothly into production at night with minimal employee disruption, delivering improved structure and security.',
      cardStack: ['ASP.NET Core MVC', 'SQL Server'],
      stack: ['ASP.NET Core MVC', 'C#', 'Microsoft SQL Server', 'Data Migration'],
    },
    {
      category: 'completed',
      label: '04 · Enterprise HR Application',
      heading: 'Employee Performance Evaluation System',
      modalTitle: '04 — Employee Performance Evaluation System',
      status: 'Enterprise HR System',
      statusClass: 'bg-surface-container-high text-on-surface-variant border border-outline',
      role: 'My Role: Technical Implementation & System Engineering',
      cardDescription: 'Digitizes hierarchical employee assessments along reporting lines, applies standardized criteria with automatic scoring, and feeds monthly salary calculation inputs.',
      problem: 'Hierarchical employee evaluations needed standardized criteria across reporting lines and reliable integration with monthly salary calculation inputs.',
      solution: 'Engineered an MVC-based HR evaluation system supporting reporting-line assessments (Excellent, Very Good, Good, Average, Poor), automatic scoring, and a monitoring dashboard.',
      contribution: 'Responsible for technical implementation and system engineering, working alongside an administrative counterpart who coordinated requirements and operational data.',
      impact: 'Connects standardized hierarchical evaluation outcomes directly into monthly salary calculation inputs with dashboard visibility.',
      cardStack: ['MVC'],
      stack: ['MVC'],
    },
    {
      category: 'production',
      label: '05 · Desktop Engineering Tool',
      heading: 'AirReports Optimizer',
      modalTitle: '05 — AirReports Optimizer',
      status: 'In Production',
      statusClass: 'bg-success-container text-on-success-container border border-success',
      role: 'My Role: Sole Developer (UI/UX & Full WPF Implementation)',
      cardDescription: 'Standalone Windows WPF desktop application bundling the open-source pdf-diet Python optimization engine via PyInstaller—requiring zero manual Python setup.',
      problem: 'Large scanned PDF reports were difficult to share across teams, and employees needed a simple desktop tool without manual Python installation or configuration.',
      solution: 'Designed and developed a standalone .NET 8 WPF Windows desktop application that bundles the open-source pdf-diet (Apache 2.0) Python optimization engine via PyInstaller.',
      contribution: 'Sole developer responsible for employee-focused UI/UX design, WPF application development, and seamless bundling of the optimization engine.',
      impact: 'Actively used in the workplace. Verified test result: reduced a 20.97 MB scanned PDF to 4.40 MB (approximately 79% smaller) while preserving PDF format.',
      cardStack: ['.NET 8 / WPF', 'pdf-diet', 'PyInstaller'],
      stack: ['.NET 8', 'WPF', 'Python', 'pdf-diet (Apache 2.0)', 'PyInstaller'],
    },
    {
      category: 'production',
      label: '06 · Aircraft Cleaning Management',
      heading: 'Deep Clean',
      modalTitle: '06 — Deep Clean',
      status: 'In Production',
      statusClass: 'bg-success-container text-on-success-container border border-success',
      role: 'My Role: Backend Developer & UI/UX Designer (Team Contribution)',
      cardDescription: 'Aircraft cleaning management system tracking cleaning operations, crew responsibility, progress monitoring, and incident reporting across the fleet.',
      problem: 'Fleet aircraft cleaning operations required end-to-end visibility across cleaning status, crew responsibility, progress monitoring, and incident reporting.',
      solution: 'Contributed to an aircraft cleaning management system built with .NET and Angular to track fleet cleaning operations.',
      contribution: 'Worked as part of a development team, responsible for backend development in .NET and UI/UX design. Frontend implementation in Angular was handled by teammates.',
      impact: 'Currently in production, providing end-to-end operational visibility of aircraft cleaning processes.',
      cardStack: ['.NET (Backend)', 'Angular (Team)'],
      stack: ['.NET (Backend)', 'UI/UX Design', 'Angular (Team)'],
    },
    {
      category: 'planning',
      label: '07 · Recruitment Platform Redesign',
      heading: 'HR Holding Recruitment Portal',
      modalTitle: '07 — HR Holding Recruitment Portal',
      status: 'Planning',
      statusClass: 'bg-surface-container-high text-on-surface-variant border border-outline',
      role: 'My Role: Full Project Ownership (Planning Phase)',
      cardDescription: 'Planned redesign and modernization of the HR Holding recruitment portal. Currently in planning and technical approach definition (conceptual stage).',
      problem: 'The existing HR Holding recruitment portal requires a structured redesign and modernization.',
      solution: 'Defining the conceptual recruitment journey (Candidate → Application → Recruitment Process → HR Management) and technical approach.',
      contribution: 'Leading planning and technical approach definition. Implementation has not started yet.',
      impact: 'Planning-stage initiative; no implemented features or technology stack finalized yet.',
      cardStack: ['Conceptual Workflow'],
      stack: ['Planning Stage', 'Conceptual Workflow'],
    },
    {
      category: 'development',
      label: '08 · Corporate Website & Dashboard',
      heading: 'EgyptAir Ground Services',
      modalTitle: '08 — EgyptAir Ground Services',
      status: 'In Development',
      statusClass: 'bg-warning-container text-on-warning-container border border-warning',
      role: 'My Role: Team Lead & Hands-On Full Stack Developer',
      cardDescription: 'Leading the development team building a full-stack corporate website and administrative management dashboard. UI/UX design is completed; implementation is underway.',
      problem: 'EgyptAir Ground Services needed a modern public-facing corporate website paired with an administrative dashboard to manage website content and data.',
      solution: 'Leading a full-stack .NET and Angular build covering both the corporate website and its administrative management dashboard.',
      contribution: 'Leading the development team, participating in architecture definition, contributing directly to code, making technical decisions, and coordinating implementation.',
      impact: 'UI/UX design is completed; the project is currently under active development (not yet deployed).',
      cardStack: ['.NET', 'Angular', 'Team Lead'],
      stack: ['.NET', 'Angular', 'Team Leadership', 'Architecture'],
    },
    {
      category: 'planning',
      label: '09 · Aircraft First Aid Kit Tracking',
      heading: 'Sky Care',
      modalTitle: '09 — Sky Care',
      status: 'Pre-development / Master Data Collection',
      statusClass: 'bg-surface-container-high text-on-surface-variant border border-outline',
      role: 'My Role: Original Idea Owner, System Analysis, Architecture & UI/UX Design',
      cardDescription: 'Originated and designed a QR-code-based tracking solution for aircraft first-aid kits across Preventive Medicine, Security, and Cabin Crew. UI/UX completed; master data collection underway.',
      problem: 'Aircraft first-aid kits lacked unified visibility and accountability across Preventive Medicine, Security, and Cabin Crew.',
      solution: 'Designed a QR-code-based kit tracking lifecycle covering kit identification, handover/receipt records, location/status visibility, missing/damaged reporting, replacement workflows, and audit trails.',
      contribution: 'Originated the concept, conducted system analysis and workflow design, defined the architecture, and completed the UI/UX design.',
      impact: 'UI/UX design is completed; master data collection is currently underway before software development begins.',
      cardStack: ['QR Lifecycle', 'System Analysis'],
      stack: ['QR-Code Workflow', 'System Analysis', 'Architecture', 'UI/UX Design'],
    },
    {
      category: 'committee',
      label: '10 · Technical Committee & Decision Support',
      heading: 'Airport Passenger Assistance Initiative',
      modalTitle: '10 — Airport Passenger Assistance Initiative',
      status: 'Ongoing committee involvement',
      statusClass: 'bg-secondary-container text-primary border border-primary',
      role: 'My Role: Technical Committee Member & Advisor (Not Developer or Owner)',
      cardDescription: "Representing the Development Department's technical perspective alongside the General Manager on a high-level committee overseeing an external passenger assistance initiative.",
      problem: 'An external airport passenger assistance system initiative required technical, operational, and regulatory risk evaluation before contractual commitments.',
      solution: "Representing the Development Department's technical perspective alongside the General Manager on a high-level company committee.",
      contribution: "Advising on technical/operational decisions, evaluating risks, and applying prior experience with Cairo Airport Company and Egyptian Customs Authority—including identifying the need for Egyptian security authorities' position on externally sourced equipment before signing supplier contracts.",
      impact: 'Helped prevent potential contractual penalties if externally sourced equipment could not receive airport entry approval.',
      cardStack: ['Risk Assessment', 'Advisory'],
      stack: ['Technical Committee', 'Risk Assessment', 'Regulatory Advisory'],
    },
  ];

  readonly localizedCaseStudies = computed(() => this.i18n.localizeAll(this.caseStudies));

  readonly filteredCases = computed<ArchiveCaseStudyItem[]>(() => {
    const filter = this.activeFilter();
    return this.localizedCaseStudies()
      .map((caseStudy, index) => ({ case: caseStudy, index }))
      .filter((item) => filter === 'all' || item.case.category === filter);
  });

  ngAfterViewInit(): void {
    if (!this.prefersReducedMotion && 'IntersectionObserver' in window) {
      this.revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).classList.add('is-visible');
              this.revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );

      this.destroyRef.onDestroy(() => this.revealObserver?.disconnect());
    }

    this.observeRevealables();
  }

  setFilter(filter: CaseFilter): void {
    if (filter === this.activeFilter()) {
      return;
    }

    this.activeFilter.set(filter);

    // Wait for Angular to render the newly filtered cards, then show them all.
    // Filtering is an explicit user action, so the results must be visible right away.
    afterNextRender(() => this.revealAllCards(), { injector: this.injector });
  }

  private observeRevealables(): void {
    const host = this.elementRef.nativeElement;
    const revealElements = host.querySelectorAll('.reveal-on-scroll:not(.is-visible)') as NodeListOf<HTMLElement>;

    if (!this.revealObserver) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    revealElements.forEach((el) => this.revealObserver?.observe(el));
  }

  private revealAllCards(): void {
    const cards = this.elementRef.nativeElement.querySelectorAll(
      '.project-card.reveal-on-scroll'
    ) as NodeListOf<HTMLElement>;

    cards.forEach((card) => {
      card.classList.add('is-visible');
      this.revealObserver?.unobserve(card);
    });
  }
}
