import {
  AfterViewInit,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  Injector,
  ViewEncapsulation,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { Navbar } from '../../sharedComponents/navbar/navbar';
import { Footer } from '../../sharedComponents/footer/footer';
import { SkillsHeaderSection } from './skills-header-section/skills-header-section';
import { CoreStackSection } from './core-stack-section/core-stack-section';
import { EngineeringCapabilitiesSection } from './engineering-capabilities-section/engineering-capabilities-section';
import { TechExplorerSection } from './tech-explorer-section/tech-explorer-section';
import { ContinuousLearningSection } from './continuous-learning-section/continuous-learning-section';
import { SkillFilter } from './skills.data';

@Component({
  selector: 'app-skills',
  imports: [
    Navbar,
    Footer,
    SkillsHeaderSection,
    CoreStackSection,
    EngineeringCapabilitiesSection,
    TechExplorerSection,
    ContinuousLearningSection,
  ],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
  encapsulation: ViewEncapsulation.None,
})
export class SkillsPage implements AfterViewInit {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly document = inject(DOCUMENT);
  private revealObserver?: IntersectionObserver;
  private readonly prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  readonly activeFilter = signal<SkillFilter>('all');
  readonly activeTech = signal<string>('.NET');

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

  setFilter(filter: SkillFilter): void {
    if (filter === this.activeFilter()) {
      return;
    }

    this.activeFilter.set(filter);

    // Filtering is an explicit user action, so the matching cards must be visible right away.
    afterNextRender(() => this.revealAllCards(), { injector: this.injector });
  }

  selectTech(tech: string): void {
    this.activeTech.set(tech);
  }

  inspectTech(tech: string): void {
    this.activeTech.set(tech);
    const section = this.document.getElementById('tech-explorer');
    section?.scrollIntoView({
      behavior: this.prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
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
      '.reveal-on-scroll'
    ) as NodeListOf<HTMLElement>;

    cards.forEach((card) => {
      card.classList.add('is-visible');
      this.revealObserver?.unobserve(card);
    });
  }
}
