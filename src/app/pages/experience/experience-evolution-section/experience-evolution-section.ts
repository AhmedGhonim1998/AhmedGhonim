import {
  AfterViewInit,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { PROFESSIONAL_MILESTONES } from '../experience.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-experience-evolution-section',
  templateUrl: './experience-evolution-section.html',
  styleUrl: './experience-evolution-section.css',
})
export class ExperienceEvolutionSection implements AfterViewInit {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  private readonly prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  readonly milestones = computed(() => this.i18n.localizeAll(PROFESSIONAL_MILESTONES));
  readonly trackActive = signal(false);

  ngAfterViewInit(): void {
    const track = this.elementRef.nativeElement.querySelector(
      '#evolution-track-x'
    ) as HTMLElement | null;

    if (!track) {
      return;
    }

    if (this.prefersReducedMotion || !('IntersectionObserver' in window)) {
      this.trackActive.set(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          this.trackActive.set(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(track);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
