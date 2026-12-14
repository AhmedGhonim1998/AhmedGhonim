import { Component, inject, input } from '@angular/core';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-case-study-diagram',
  imports: [],
  templateUrl: './case-study-diagram.html',
  styleUrl: './case-study-diagram.css',
})
export class CaseStudyDiagram {
  readonly projectId = input.required<number>();
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
}
