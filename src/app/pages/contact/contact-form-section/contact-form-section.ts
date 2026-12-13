import { Component, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  CONTACT_EMAIL,
  CONTACT_TOPICS,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
} from '../contact.data';
import { LanguageService } from '../../../i18n/language.service';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

@Component({
  selector: 'app-contact-form-section',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form-section.html',
  styleUrl: './contact-form-section.css',
})
export class ContactFormSection {
  private readonly http = inject(HttpClient);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  readonly i18n = inject(LanguageService);
  readonly t = this.i18n.t;

  readonly topics = CONTACT_TOPICS;
  readonly contactEmail = CONTACT_EMAIL;
  readonly selectedTopic = signal(CONTACT_TOPICS[0]);
  readonly submitState = signal<SubmitState>('idle');
  readonly showValidationError = signal(false);
  readonly selectedTopicLabel = computed(() => this.t(this.selectedTopic()));

  readonly form = this.formBuilder.group({
    name: ['', Validators.required],
    organization: [''],
    replyTo: ['', Validators.required],
    message: ['', Validators.required],
  });

  selectTopic(topic: string): void {
    this.selectedTopic.set(topic);
  }

  submit(): void {
    if (this.submitState() === 'sending') {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.showValidationError.set(true);
      return;
    }

    this.showValidationError.set(false);
    this.submitState.set('sending');

    const { name, organization, replyTo, message } = this.form.getRawValue();
    const topic = this.selectedTopic();
    const email = this.isEmail(replyTo) ? replyTo.trim() : undefined;

    this.http
      .post<Web3FormsResponse>(WEB3FORMS_ENDPOINT, {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Portfolio inquiry — ${topic} — ${name}`,
        from_name: name,
        name,
        organization: organization.trim() || undefined,
        email,
        replyto: email,
        contact: replyTo.trim(),
        topic,
        message,
      })
      .subscribe({
        next: (response) => {
          this.submitState.set(response.success ? 'success' : 'error');
        },
        error: () => {
          this.submitState.set('error');
        },
      });
  }

  reset(): void {
    this.showValidationError.set(false);
    this.submitState.set('idle');
  }

  private isEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }
}
