import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SKILL_FILTERS, SkillFilter } from '../skills.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-skills-header-section',
  imports: [RouterLink],
  templateUrl: './skills-header-section.html',
  styleUrl: './skills-header-section.css',
})
export class SkillsHeaderSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  readonly activeFilter = input<SkillFilter>('all');
  readonly filterChange = output<SkillFilter>();

  readonly filters = computed(() => this.i18n.localizeAll(SKILL_FILTERS));

  selectFilter(filter: SkillFilter): void {
    this.filterChange.emit(filter);
  }
}
