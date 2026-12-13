import { Component, computed, inject, input, output } from '@angular/core';
import { SKILL_DOMAIN_CARDS, SkillFilter } from '../skills.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-core-stack-section',
  imports: [],
  templateUrl: './core-stack-section.html',
  styleUrl: './core-stack-section.css',
})
export class CoreStackSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  readonly activeFilter = input<SkillFilter>('all');
  readonly inspectTech = output<string>();

  readonly cards = computed(() => this.i18n.localizeAll(SKILL_DOMAIN_CARDS));

  isCardVisible(domain: string): boolean {
    const filter = this.activeFilter();
    return filter === 'all' || filter === domain;
  }

  onInspectTech(tech: string): void {
    this.inspectTech.emit(tech);
  }
}
