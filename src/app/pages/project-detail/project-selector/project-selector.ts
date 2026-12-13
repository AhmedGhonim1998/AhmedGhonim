import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectSummary } from '../case-study-detail.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-project-selector',
  imports: [RouterLink],
  templateUrl: './project-selector.html',
  styleUrl: './project-selector.css',
})
export class ProjectSelector {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  readonly projects = input.required<ProjectSummary[]>();
  readonly activeId = input.required<number>();
}
