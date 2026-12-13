import { Component, inject, input } from '@angular/core';
import { CaseStudyDetail } from '../case-study-detail.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-contribution-section',
  imports: [],
  templateUrl: './contribution-section.html',
  styleUrl: './contribution-section.css',
})
export class ContributionSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  readonly project = input.required<CaseStudyDetail>();
}
