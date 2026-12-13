import { Component, ViewEncapsulation } from '@angular/core';
import { Navbar } from '../../sharedComponents/navbar/navbar';
import { Footer } from '../../sharedComponents/footer/footer';
import { ContactHeaderSection } from './contact-header-section/contact-header-section';
import { ContactChannelsSection } from './contact-channels-section/contact-channels-section';
import { ContactFormSection } from './contact-form-section/contact-form-section';

@Component({
  selector: 'app-contact',
  imports: [
    Navbar,
    Footer,
    ContactHeaderSection,
    ContactChannelsSection,
    ContactFormSection,
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  encapsulation: ViewEncapsulation.None,
})
export class ContactPage {}
