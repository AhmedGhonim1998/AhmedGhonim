import { Component, computed, inject, input, output } from '@angular/core';
import { ENGINEERING_STAGES } from '../about.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-engineering-approach-section',
  templateUrl: './engineering-approach-section.html',
  styleUrl: './engineering-approach-section.css',
})
export class EngineeringApproachSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  readonly activeStage = input<number>(0);
  readonly stageChange = output<number>();

  readonly stages = computed(() => this.i18n.localizeAll(ENGINEERING_STAGES));

  readonly active = computed(() => this.stages()[this.activeStage()] ?? this.stages()[0]);

  selectStage(index: number): void {
    this.stageChange.emit(index);
  }
}
