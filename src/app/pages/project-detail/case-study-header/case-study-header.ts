import { Component, inject, input } from '@angular/core';
import { CaseStudyDetail } from '../case-study-detail.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-case-study-header',
  imports: [],
  templateUrl: './case-study-header.html',
  styleUrl: './case-study-header.css',
})
export class CaseStudyHeader {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  readonly project = input.required<CaseStudyDetail>();
}
