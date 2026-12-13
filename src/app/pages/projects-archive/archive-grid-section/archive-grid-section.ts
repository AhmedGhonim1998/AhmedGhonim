import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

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
