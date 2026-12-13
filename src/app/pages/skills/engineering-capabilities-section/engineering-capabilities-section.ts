import { Component, input } from '@angular/core';
import { ENGINEERING_CAPABILITIES, SkillFilter } from '../skills.data';

@Component({
  selector: 'app-engineering-capabilities-section',
  imports: [],
  templateUrl: './engineering-capabilities-section.html',
  styleUrl: './engineering-capabilities-section.css',
})
export class EngineeringCapabilitiesSection {
  readonly activeFilter = input<SkillFilter>('all');

  readonly capabilities = ENGINEERING_CAPABILITIES;

  isVisible(): boolean {
    const filter = this.activeFilter();
    return filter === 'all' || filter === 'architecture';
  }
}
