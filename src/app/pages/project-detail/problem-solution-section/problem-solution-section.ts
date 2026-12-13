import { Component, inject, input } from '@angular/core';
import { CaseStudyDetail } from '../case-study-detail.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-problem-solution-section',
  imports: [],
  templateUrl: './problem-solution-section.html',
  styleUrl: './problem-solution-section.css',
})
export class ProblemSolutionSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  readonly project = input.required<CaseStudyDetail>();
}
