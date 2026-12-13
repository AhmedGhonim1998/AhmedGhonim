import { Component, computed, inject } from '@angular/core';
import { EARLY_POSITIONS, EARLY_TAGS } from '../experience.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-earlier-experience-section',
  templateUrl: './earlier-experience-section.html',
  styleUrl: './earlier-experience-section.css',
})
export class EarlierExperienceSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  readonly tags = computed(() => this.i18n.localizeAll(EARLY_TAGS));
  readonly positions = computed(() => this.i18n.localizeAll(EARLY_POSITIONS));
}
