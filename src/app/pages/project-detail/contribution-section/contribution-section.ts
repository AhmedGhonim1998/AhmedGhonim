import { Component, input } from '@angular/core';
import { CaseStudyDetail } from '../case-study-detail.data';

@Component({
  selector: 'app-contribution-section',
  imports: [],
  templateUrl: './contribution-section.html',
  styleUrl: './contribution-section.css',
})
export class ContributionSection {
  readonly project = input.required<CaseStudyDetail>();
}
