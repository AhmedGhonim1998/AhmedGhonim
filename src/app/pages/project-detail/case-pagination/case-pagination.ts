import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectSummary } from '../case-study-detail.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-case-pagination',
  imports: [RouterLink],
  templateUrl: './case-pagination.html',
  styleUrl: './case-pagination.css',
})
export class CasePagination {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  readonly prev = input.required<ProjectSummary>();
  readonly next = input.required<ProjectSummary>();
}
