import { Component, input, output } from '@angular/core';
import {
  EGYPTAIR_PROJECTS,
  EXPERIENCE_FILTERS,
  ExperienceFilter,
} from '../experience.data';

@Component({
  selector: 'app-egyptair-projects-section',
  templateUrl: './egyptair-projects-section.html',
  styleUrl: './egyptair-projects-section.css',
})
export class EgyptairProjectsSection {
  readonly activeFilter = input<ExperienceFilter>('all');
  readonly filterChange = output<ExperienceFilter>();

  readonly filters = EXPERIENCE_FILTERS;
  readonly projects = EGYPTAIR_PROJECTS;

  isVisible(filter: Exclude<ExperienceFilter, 'all'>): boolean {
    const active = this.activeFilter();
    return active === 'all' || active === filter;
  }

  selectFilter(filter: ExperienceFilter): void {
    this.filterChange.emit(filter);
  }
}
