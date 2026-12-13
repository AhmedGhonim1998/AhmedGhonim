import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { Navbar } from '../../sharedComponents/navbar/navbar';
import { Footer } from '../../sharedComponents/footer/footer';
import { ExperienceHeaderSection } from './experience-header-section/experience-header-section';
import { ExperienceEvolutionSection } from './experience-evolution-section/experience-evolution-section';
import { EgyptairOverviewSection } from './egyptair-overview-section/egyptair-overview-section';
import { EgyptairProjectsSection } from './egyptair-projects-section/egyptair-projects-section';
import { EarlierExperienceSection } from './earlier-experience-section/earlier-experience-section';
import { ExperienceFilter } from './experience.data';

@Component({
  selector: 'app-experience',
  imports: [
    Navbar,
    Footer,
    ExperienceHeaderSection,
    ExperienceEvolutionSection,
    EgyptairOverviewSection,
    EgyptairProjectsSection,
    EarlierExperienceSection,
  ],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
  encapsulation: ViewEncapsulation.None,
})
export class ExperiencePage implements AfterViewInit {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private revealObserver?: IntersectionObserver;
  private readonly prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  readonly activeFilter = signal<ExperienceFilter>('all');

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

  setFilter(filter: ExperienceFilter): void {
    if (filter === this.activeFilter()) {
      return;
    }

    this.activeFilter.set(filter);

    // Filtering is an explicit user action, so the matching cards must be visible right away.
    afterNextRender(() => this.revealAllCards(), { injector: this.injector });
  }

  private observeRevealables(): void {
    const revealElements = this.elementRef.nativeElement.querySelectorAll(
      '.reveal-on-scroll:not(.is-visible)'
    ) as NodeListOf<HTMLElement>;

    if (!this.revealObserver) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    revealElements.forEach((el) => this.revealObserver?.observe(el));
  }

  private revealAllCards(): void {
    const cards = this.elementRef.nativeElement.querySelectorAll(
      '.exp-project-card.reveal-on-scroll'
    ) as NodeListOf<HTMLElement>;

    cards.forEach((card) => {
      card.classList.add('is-visible');
      this.revealObserver?.unobserve(card);
    });
  }
}
