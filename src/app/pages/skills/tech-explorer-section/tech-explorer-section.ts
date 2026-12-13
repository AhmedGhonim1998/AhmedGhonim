import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TECH_TABS } from '../skills.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-tech-explorer-section',
  imports: [RouterLink],
  templateUrl: './tech-explorer-section.html',
  styleUrl: './tech-explorer-section.css',
})
export class TechExplorerSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  readonly activeTech = input<string>('.NET');
  readonly techChange = output<string>();

  readonly tabs = computed(() => this.i18n.localizeAll(TECH_TABS));

  readonly activeProjects = computed(
    () => this.tabs().find((tab) => tab.key === this.activeTech())?.projects ?? []
  );

  selectTech(tech: string): void {
    this.techChange.emit(tech);
  }
}
