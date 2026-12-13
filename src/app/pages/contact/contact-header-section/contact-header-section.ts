import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-contact-header-section',
  imports: [RouterLink],
  templateUrl: './contact-header-section.html',
  styleUrl: './contact-header-section.css',
})
export class ContactHeaderSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
}
