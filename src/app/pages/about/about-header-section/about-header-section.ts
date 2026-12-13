import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-about-header-section',
  imports: [RouterLink],
  templateUrl: './about-header-section.html',
  styleUrl: './about-header-section.css',
})
export class AboutHeaderSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
}
