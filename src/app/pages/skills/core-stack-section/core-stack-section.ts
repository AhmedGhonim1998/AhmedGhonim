import { Component, input, output } from '@angular/core';
import { SKILL_DOMAIN_CARDS, SkillFilter } from '../skills.data';

@Component({
  selector: 'app-core-stack-section',
  imports: [],
  templateUrl: './core-stack-section.html',
  styleUrl: './core-stack-section.css',
})
export class CoreStackSection {
  readonly activeFilter = input<SkillFilter>('all');
  readonly inspectTech = output<string>();

  readonly cards = SKILL_DOMAIN_CARDS;

  isCardVisible(domain: string): boolean {
    const filter = this.activeFilter();
    return filter === 'all' || filter === domain;
  }

  onInspectTech(tech: string): void {
    this.inspectTech.emit(tech);
  }
}
