import { Component, computed, inject, input, output } from '@angular/core';
import {
  EGYPTAIR_PROJECTS,
  EXPERIENCE_FILTERS,
  ExperienceFilter,
} from '../experience.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-egyptair-projects-section',
  templateUrl: './egyptair-projects-section.html',
  styleUrl: './egyptair-projects-section.css',
})
export class EgyptairProjectsSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  readonly activeFilter = input<ExperienceFilter>('all');
  readonly filterChange = output<ExperienceFilter>();

  readonly filters = computed(() => this.i18n.localizeAll(EXPERIENCE_FILTERS));
  readonly projects = computed(() => this.i18n.localizeAll(EGYPTAIR_PROJECTS));

  isVisible(filter: Exclude<ExperienceFilter, 'all'>): boolean {
    const active = this.activeFilter();
    return active === 'all' || active === filter;
  }

  selectFilter(filter: ExperienceFilter): void {
    this.filterChange.emit(filter);
  }
}
