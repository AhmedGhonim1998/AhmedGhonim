import { Component } from '@angular/core';
import { CORE_PILLARS } from '../about.data';

@Component({
  selector: 'app-core-pillars-section',
  templateUrl: './core-pillars-section.html',
  styleUrl: './core-pillars-section.css',
})
export class CorePillarsSection {
  readonly pillars = CORE_PILLARS;
}
