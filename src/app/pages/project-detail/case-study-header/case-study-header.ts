import { Component, input } from '@angular/core';
import { CaseStudyDetail } from '../case-study-detail.data';

@Component({
  selector: 'app-case-study-header',
  imports: [],
  templateUrl: './case-study-header.html',
  styleUrl: './case-study-header.css',
})
export class CaseStudyHeader {
  readonly project = input.required<CaseStudyDetail>();
}
