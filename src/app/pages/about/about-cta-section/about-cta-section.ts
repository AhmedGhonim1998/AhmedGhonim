import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-about-cta-section',
  imports: [RouterLink],
  templateUrl: './about-cta-section.html',
  styleUrl: './about-cta-section.css',
})
export class AboutCtaSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
}
