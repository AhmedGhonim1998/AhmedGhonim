import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  ViewEncapsulation,
  inject,
  signal,
} from '@angular/core';
import { Navbar } from '../../sharedComponents/navbar/navbar';
import { Footer } from '../../sharedComponents/footer/footer';
import { AboutHeaderSection } from './about-header-section/about-header-section';
import { CorePillarsSection } from './core-pillars-section/core-pillars-section';
import { EngineeringApproachSection } from './engineering-approach-section/engineering-approach-section';
import { AboutCtaSection } from './about-cta-section/about-cta-section';

@Component({
  selector: 'app-about',
  imports: [
    Navbar,
    Footer,
    AboutHeaderSection,
    CorePillarsSection,
    EngineeringApproachSection,
    AboutCtaSection,
  ],
  templateUrl: './about.html',
  styleUrl: './about.css',
  encapsulation: ViewEncapsulation.None,
})
export class AboutPage implements AfterViewInit {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  readonly activeStage = signal(0);

  selectStage(index: number): void {
    this.activeStage.set(index);
  }

  ngAfterViewInit(): void {
    const revealElements = this.elementRef.nativeElement.querySelectorAll(
      '.reveal-on-scroll'
    ) as NodeListOf<HTMLElement>;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealElements.forEach((el) => observer.observe(el));
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
