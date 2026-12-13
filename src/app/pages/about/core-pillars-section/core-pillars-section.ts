import { Component, computed, inject } from '@angular/core';
import { CORE_PILLARS } from '../about.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-core-pillars-section',
  templateUrl: './core-pillars-section.html',
  styleUrl: './core-pillars-section.css',
})
export class CorePillarsSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  readonly pillars = computed(() => this.i18n.localizeAll(CORE_PILLARS));
}
