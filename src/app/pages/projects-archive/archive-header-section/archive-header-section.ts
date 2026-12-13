import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

type CaseFilter = 'all' | 'production' | 'completed' | 'development' | 'planning' | 'committee';

interface FilterOption {
  value: CaseFilter;
  label: string;
}

@Component({
  selector: 'app-archive-header-section',
  imports: [RouterLink],
  templateUrl: './archive-header-section.html',
  styleUrl: './archive-header-section.css',
})
export class ArchiveHeaderSection {
  readonly activeFilter = input<CaseFilter>('all');
  readonly filterChange = output<CaseFilter>();

  readonly filters: FilterOption[] = [
    { value: 'all', label: 'All (10)' },
    { value: 'production', label: 'Deployed / In Production' },
    { value: 'completed', label: 'Completed' },
    { value: 'development', label: 'In Development' },
    { value: 'planning', label: 'Planning / Pre-Dev' },
    { value: 'committee', label: 'Technical Committee' },
  ];

  selectFilter(filter: CaseFilter): void {
    this.filterChange.emit(filter);
  }
}
