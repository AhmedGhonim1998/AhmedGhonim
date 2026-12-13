import { Component } from '@angular/core';
import { EGYPTAIR_RESPONSIBILITIES } from '../experience.data';

@Component({
  selector: 'app-egyptair-overview-section',
  templateUrl: './egyptair-overview-section.html',
  styleUrl: './egyptair-overview-section.css',
})
export class EgyptairOverviewSection {
  readonly responsibilities = EGYPTAIR_RESPONSIBILITIES;
}
