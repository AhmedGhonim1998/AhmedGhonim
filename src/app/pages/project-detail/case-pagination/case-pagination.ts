import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectSummary } from '../case-study-detail.data';

@Component({
  selector: 'app-case-pagination',
  imports: [RouterLink],
  templateUrl: './case-pagination.html',
  styleUrl: './case-pagination.css',
})
export class CasePagination {
  readonly prev = input.required<ProjectSummary>();
  readonly next = input.required<ProjectSummary>();
}
