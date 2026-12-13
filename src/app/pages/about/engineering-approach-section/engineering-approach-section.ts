import { Component, computed, input, output } from '@angular/core';
import { ENGINEERING_STAGES } from '../about.data';

@Component({
  selector: 'app-engineering-approach-section',
  templateUrl: './engineering-approach-section.html',
  styleUrl: './engineering-approach-section.css',
})
export class EngineeringApproachSection {
  readonly activeStage = input<number>(0);
  readonly stageChange = output<number>();

  readonly stages = ENGINEERING_STAGES;

  readonly active = computed(
    () => this.stages[this.activeStage()] ?? this.stages[0]
  );

  selectStage(index: number): void {
    this.stageChange.emit(index);
  }
}
