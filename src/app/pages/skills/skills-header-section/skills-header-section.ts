import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SKILL_FILTERS, SkillFilter } from '../skills.data';

@Component({
  selector: 'app-skills-header-section',
  imports: [RouterLink],
  templateUrl: './skills-header-section.html',
  styleUrl: './skills-header-section.css',
})
export class SkillsHeaderSection {
  readonly activeFilter = input<SkillFilter>('all');
  readonly filterChange = output<SkillFilter>();

  readonly filters = SKILL_FILTERS;

  selectFilter(filter: SkillFilter): void {
    this.filterChange.emit(filter);
  }
}
