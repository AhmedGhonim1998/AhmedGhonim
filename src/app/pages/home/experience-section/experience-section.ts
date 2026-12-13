import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-experience-section',
  imports: [],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.css',
})
export class ExperienceSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
}
