import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TECH_TABS } from '../skills.data';

@Component({
  selector: 'app-tech-explorer-section',
  imports: [RouterLink],
  templateUrl: './tech-explorer-section.html',
  styleUrl: './tech-explorer-section.css',
})
export class TechExplorerSection {
  readonly activeTech = input<string>('.NET');
  readonly techChange = output<string>();

  readonly tabs = TECH_TABS;

  readonly activeProjects = computed(
    () => this.tabs.find((tab) => tab.key === this.activeTech())?.projects ?? []
  );

  selectTech(tech: string): void {
    this.techChange.emit(tech);
  }
}
