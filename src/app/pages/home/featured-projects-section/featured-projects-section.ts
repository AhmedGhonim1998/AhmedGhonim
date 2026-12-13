import { Component, output, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-featured-projects-section',
  imports: [RouterLink],
  templateUrl: './featured-projects-section.html',
  styleUrl: './featured-projects-section.css',
})
export class FeaturedProjectsSection {
  readonly caseSelected = output<number>();
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
}
