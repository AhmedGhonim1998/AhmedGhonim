import { Component } from '@angular/core';
import { EARLY_POSITIONS, EARLY_TAGS } from '../experience.data';

@Component({
  selector: 'app-earlier-experience-section',
  templateUrl: './earlier-experience-section.html',
  styleUrl: './earlier-experience-section.css',
})
export class EarlierExperienceSection {
  readonly tags = EARLY_TAGS;
  readonly positions = EARLY_POSITIONS;
}
