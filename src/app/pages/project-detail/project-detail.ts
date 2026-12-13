import { Component, ViewEncapsulation, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Navbar } from '../../sharedComponents/navbar/navbar';
import { Footer } from '../../sharedComponents/footer/footer';
import { ProjectSelector } from './project-selector/project-selector';
import { CaseStudyHeader } from './case-study-header/case-study-header';
import { CaseStudyDiagram } from './case-study-diagram/case-study-diagram';
import { ProblemSolutionSection } from './problem-solution-section/problem-solution-section';
import { ContributionSection } from './contribution-section/contribution-section';
import { CasePagination } from './case-pagination/case-pagination';
import { CASE_STUDIES, ProjectSummary } from './case-study-detail.data';
import { LanguageService } from '../../i18n/language.service';

@Component({
  selector: 'app-project-detail',
  imports: [
    RouterLink,
    Navbar,
    Footer,
    ProjectSelector,
    CaseStudyHeader,
    CaseStudyDiagram,
    ProblemSolutionSection,
    ContributionSection,
    CasePagination,
  ],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css',
  encapsulation: ViewEncapsulation.None,
})
export class ProjectDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly caseStudies = computed(() => this.i18n.localizeAll(CASE_STUDIES));

  readonly tabs = computed<ProjectSummary[]>(() =>
    this.caseStudies().map((project) => ({ id: project.id, short: project.short }))
  );

  readonly currentId = computed(() => {
    const id = Number(this.params().get('id'));
    return Number.isInteger(id) && id >= 1 && id <= CASE_STUDIES.length ? id : 1;
  });

  readonly currentProject = computed(() => this.caseStudies()[this.currentId() - 1]);

  readonly prevProject = computed(
    () => this.caseStudies()[(this.currentId() - 2 + this.caseStudies().length) % this.caseStudies().length]
  );

  readonly nextProject = computed(() => this.caseStudies()[this.currentId() % this.caseStudies().length]);
}
