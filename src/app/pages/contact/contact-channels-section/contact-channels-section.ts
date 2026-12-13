import { Component, computed, inject } from '@angular/core';
import { CONTACT_CHANNELS, DISCUSSION_AREAS } from '../contact.data';
import { LanguageService } from '../../../i18n/language.service';

@Component({
  selector: 'app-contact-channels-section',
  templateUrl: './contact-channels-section.html',
  styleUrl: './contact-channels-section.css',
})
export class ContactChannelsSection {
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;
  readonly channels = computed(() => this.i18n.localizeAll(CONTACT_CHANNELS));
  readonly areas = computed(() => this.i18n.localizeAll(DISCUSSION_AREAS));
}
