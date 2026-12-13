import { Component, computed, inject, input } from '@angular/core';
import { ENGINEERING_CAPABILITIES, SkillFilter } from '../skills.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-engineering-capabilities-section',
  imports: [],
  templateUrl: './engineering-capabilities-section.html',
  styleUrl: './engineering-capabilities-section.css',
})
export class EngineeringCapabilitiesSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  readonly activeFilter = input<SkillFilter>('all');

  readonly capabilities = computed(() => this.i18n.localizeAll(ENGINEERING_CAPABILITIES));

  isVisible(): boolean {
    const filter = this.activeFilter();
    return filter === 'all' || filter === 'architecture';
  }
}
