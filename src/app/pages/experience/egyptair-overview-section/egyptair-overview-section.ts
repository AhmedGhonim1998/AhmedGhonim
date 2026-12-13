import { Component, computed, inject } from '@angular/core';
import { EGYPTAIR_RESPONSIBILITIES } from '../experience.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-egyptair-overview-section',
  templateUrl: './egyptair-overview-section.html',
  styleUrl: './egyptair-overview-section.css',
})
export class EgyptairOverviewSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  readonly responsibilities = computed(() => this.i18n.localizeAll(EGYPTAIR_RESPONSIBILITIES));
}
