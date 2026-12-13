import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectSummary } from '../case-study-detail.data';

@Component({
  selector: 'app-project-selector',
  imports: [RouterLink],
  templateUrl: './project-selector.html',
  styleUrl: './project-selector.css',
})
export class ProjectSelector {
  readonly projects = input.required<ProjectSummary[]>();
  readonly activeId = input.required<number>();
}
