import { Component, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-featured-projects-section',
  imports: [RouterLink],
  templateUrl: './featured-projects-section.html',
  styleUrl: './featured-projects-section.css',
})
export class FeaturedProjectsSection {
  readonly caseSelected = output<number>();
}
