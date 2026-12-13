import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../i18n/language.service';

export interface ArchiveGridItem {
  index: number;
  case: {
    category: string;
    label: string;
    heading: string;
    status: string;
    statusClass: string;
    role: string;
    cardDescription: string;
    cardStack: string[];
  };
}

@Component({
  selector: 'app-archive-grid-section',
  imports: [RouterLink],
  templateUrl: './archive-grid-section.html',
  styleUrl: './archive-grid-section.css',
})
export class ArchiveGridSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  readonly items = input.required<ArchiveGridItem[]>();

  statusDotClass(category: string): string {
    switch (category) {
      case 'production':
        return 'bg-success';
      case 'development':
        return 'bg-warning';
      case 'planning':
        return 'bg-outline';
      default:
        return 'bg-primary';
    }
  }
}
