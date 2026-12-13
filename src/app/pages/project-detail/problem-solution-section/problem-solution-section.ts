import { Component, input } from '@angular/core';
import { CaseStudyDetail } from '../case-study-detail.data';

@Component({
  selector: 'app-problem-solution-section',
  imports: [],
  templateUrl: './problem-solution-section.html',
  styleUrl: './problem-solution-section.css',
})
export class ProblemSolutionSection {
  readonly project = input.required<CaseStudyDetail>();
}
