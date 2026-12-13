import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-experience-header-section',
  imports: [RouterLink],
  templateUrl: './experience-header-section.html',
  styleUrl: './experience-header-section.css',
})
export class ExperienceHeaderSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
}
