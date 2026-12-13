import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-continuous-learning-section',
  imports: [],
  templateUrl: './continuous-learning-section.html',
  styleUrl: './continuous-learning-section.css',
})
export class ContinuousLearningSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
}
