import { Component, input } from '@angular/core';

@Component({
  selector: 'app-case-study-diagram',
  imports: [],
  templateUrl: './case-study-diagram.html',
  styleUrl: './case-study-diagram.css',
})
export class CaseStudyDiagram {
  readonly projectId = input.required<number>();
}
