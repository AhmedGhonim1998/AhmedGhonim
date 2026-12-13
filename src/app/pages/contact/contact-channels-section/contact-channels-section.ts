import { Component } from '@angular/core';
import { CONTACT_CHANNELS, DISCUSSION_AREAS } from '../contact.data';

@Component({
  selector: 'app-contact-channels-section',
  templateUrl: './contact-channels-section.html',
  styleUrl: './contact-channels-section.css',
})
export class ContactChannelsSection {
  readonly channels = CONTACT_CHANNELS;
  readonly areas = DISCUSSION_AREAS;
}
