import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  ViewEncapsulation,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Navbar } from '../../sharedComponents/navbar/navbar';
import { Footer } from '../../sharedComponents/footer/footer';
import { HeroSection } from './hero-section/hero-section';
import { AboutSection } from './about-section/about-section';
import { ExperienceSection } from './experience-section/experience-section';
import { FeaturedProjectsSection } from './featured-projects-section/featured-projects-section';
import { SkillsSection } from './skills-section/skills-section';
import { ContactSection } from './contact-section/contact-section';
import { LanguageService } from '../../i18n/language.service';

export interface CaseStudy {
  title: string;
  status: string;
  statusClass: string;
  role: string;
  problem: string;
  solution: string;
  contribution: string;
  impact: string;
  stack: string[];
}

@Component({
  selector: 'app-home',
  imports: [
    Navbar,
    Footer,
    HeroSection,
    AboutSection,
    ExperienceSection,
    FeaturedProjectsSection,
    SkillsSection,
    ContactSection,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
  encapsulation: ViewEncapsulation.None,
})
export class HomePage implements AfterViewInit {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  readonly selectedCaseIndex = signal<number | null>(null);

  readonly caseStudies: CaseStudy[] = [
    {
      title: 'GDS to Altea NDC Migration',
      status: 'Completed Contribution',
      statusClass: 'bg-secondary-container text-primary border border-primary',
      role: 'My Role: Backend Integration Developer (Collaborative)',
      problem:
        "Distribution communication relied on an external intermediary data relay path between Amadeus and internal company systems, with agent setup taking approximately 2–3 days.",
      solution:
        "Contributed to modernizing EgyptAir's distribution integration architecture by implementing direct REST-based communication using XML payloads between Amadeus and internal systems.",
      contribution:
        "Developed the backend integration on the company's side, implemented REST/XML communication, collaborated with another developer on flight, meal, and seat package bundling, and helped eliminate the intermediary relay path.",
      impact:
        'Overall project outcome: the broader migration reduced the agent setup process from approximately 2–3 days to less than one hour.',
      stack: ['.NET', 'REST API', 'XML Payloads', 'NDC Integration'],
    },
    {
      title: 'AirBot — Internal IT Helpdesk Chatbot',
      status: 'Deployed / In Use',
      statusClass:
        'bg-success-container text-on-success-container border border-success',
      role: 'My Role: Sole Developer & Solution Designer',
      problem:
        'Employees needed a fast, domain-restricted way to resolve common technical issues, search internal knowledge base files, and track support tickets.',
      solution:
        'Designed and independently developed a rule-based IT helpdesk chatbot using Botpress with custom keyword tokenization, pre-indexing, relevance ranking, and integrated ticket creation and status tracking (non-LLM).',
      contribution:
        'Sole developer responsible for solution architecture, custom knowledge base indexing and keyword retrieval, domain-restricted support flows, device-type tracking, and ticket escalation workflows.',
      impact:
        'Deployed and actively in use, enabling employees to self-resolve common issues or submit and track support requests with device context.',
      stack: ['Botpress', 'Custom Indexing', 'Tokenization', 'Rule-Based Flows'],
    },
    {
      title: 'PS EgyptAir Payroll Portal',
      status: 'Completed / Rebuilt',
      statusClass: 'bg-secondary-container text-primary border border-primary',
      role: 'My Role: Sole Developer',
      problem:
        'The legacy ASP.NET WebForms portal and its underlying database were outdated, poorly structured, lacked proper table relationships, and had security weaknesses.',
      solution:
        'Rebuilt the portal from the ground up using ASP.NET Core MVC with a redesigned relational database schema, migrated existing data, and executed a controlled night cutover while keeping the old system operational during testing.',
      contribution:
        'Sole developer: designed the complete UI/UX, built the backend and administrative management features, redesigned the database schema from scratch, migrated legacy data, and managed production cutover. (Note: displays payroll/payslip information; does not calculate salaries.)',
      impact:
        'Completed and transitioned smoothly into production at night with minimal employee disruption, delivering improved structure and security.',
      stack: ['ASP.NET Core MVC', 'C#', 'Microsoft SQL Server', 'Data Migration'],
    },
    {
      title: 'AirReports Optimizer',
      status: 'In Production',
      statusClass:
        'bg-success-container text-on-success-container border border-success',
      role: 'My Role: Sole Developer (UI/UX & Full WPF Implementation)',
      problem:
        'Large scanned PDF reports were difficult to share across teams, and employees needed a simple desktop tool without manual Python installation or configuration.',
      solution:
        'Designed and developed a standalone .NET 8 WPF Windows desktop application that bundles the open-source pdf-diet (Apache 2.0) Python optimization engine via PyInstaller.',
      contribution:
        'Sole developer responsible for employee-focused UI/UX design, WPF application development, and seamless bundling of the optimization engine.',
      impact:
        'Actively used in the workplace. Verified test result: reduced a 20.97 MB scanned PDF to 4.40 MB (approximately 79% smaller) while preserving PDF format.',
      stack: ['.NET 8', 'WPF', 'Python', 'pdf-diet (Apache 2.0)', 'PyInstaller'],
    },
  ];

  readonly localizedCaseStudies = computed(() => this.i18n.localizeAll(this.caseStudies));

  readonly selectedCase = computed(() => {
    const idx = this.selectedCaseIndex();
    return idx === null ? null : (this.localizedCaseStudies()[idx] ?? null);
  });

  ngAfterViewInit(): void {
    this.initScrollReveal();
  }

  openCase(index: number): void {
    this.selectedCaseIndex.set(index);
  }

  closeCase(): void {
    this.selectedCaseIndex.set(null);
  }

  onModalBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeCase();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedCase()) {
      this.closeCase();
    }
  }

  private initScrollReveal(): void {
    const host = this.elementRef.nativeElement;
    const revealElements = host.querySelectorAll('.reveal-on-scroll') as NodeListOf<HTMLElement>;
    const timelineLine = host.querySelector('#timeline-progress') as HTMLElement | null;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
      timelineLine?.classList.add('is-active');
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    let lineObserver: IntersectionObserver | undefined;
    if (timelineLine) {
      lineObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            timelineLine.classList.add('is-active');
            lineObserver?.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      lineObserver.observe(timelineLine);
    }

    this.destroyRef.onDestroy(() => {
      revealObserver.disconnect();
      lineObserver?.disconnect();
    });
  }
}
