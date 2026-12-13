import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { AR_TRANSLATIONS } from '../i18n/ar';

export type Language = 'en' | 'ar';
export type TextDirection = 'ltr' | 'rtl';

const STORAGE_KEY = 'aa-portfolio-lang';

function readStoredLanguage(): Language | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'ar' || value === 'en' ? value : null;
  } catch {
    return null;
  }
}

function detectBrowserLanguage(): Language {
  try {
    const browserLanguage = (navigator.language || 'en').toLowerCase();
    return browserLanguage.startsWith('ar') ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

/**
 * Signal-based runtime localization.
 *
 * Templates call `t('English source text')`; reading the `lang` signal inside
 * `t` makes every template that uses it re-render when the language changes.
 * Data collections can be localized in one step with `localizeAll`.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly _lang = signal<Language>(readStoredLanguage() ?? detectBrowserLanguage());

  readonly lang = this._lang.asReadonly();
  readonly isArabic = computed(() => this._lang() === 'ar');
  readonly dir = computed<TextDirection>(() => (this._lang() === 'ar' ? 'rtl' : 'ltr'));

  constructor() {
    this.applyDocumentLanguage(this._lang());
    effect(() => this.applyDocumentLanguage(this._lang()));
  }

  readonly setLanguage = (language: Language): void => {
    this._lang.set(language);
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be unavailable in private mode; language still applies in-session.
    }
  };

  readonly toggleLanguage = (): void => {
    this.setLanguage(this._lang() === 'ar' ? 'en' : 'ar');
  };

  /** Translate an English source string, with optional `{placeholder}` params. */
  readonly t = (key: string, params?: Record<string, string | number>): string => {
    const source = this._lang() === 'ar' ? (AR_TRANSLATIONS[key] ?? AR_TRANSLATIONS[key.trim()] ?? key) : key;
    return params ? this.interpolate(source, params) : source;
  };

  /**
   * Deeply localize a plain data structure. Only string values are translated;
   * structural values such as CSS classes or icon names pass through untouched.
   */
  readonly localizeAll = <T>(value: T): T => {
    if (this._lang() !== 'ar' || value === null || value === undefined) {
      return value;
    }

    if (typeof value === 'string') {
      return this.t(value) as unknown as T;
    }

    if (Array.isArray(value)) {
      return value.map((item) => this.localizeAll(item)) as unknown as T;
    }

    if (typeof value === 'object') {
      const prototype = Object.getPrototypeOf(value);
      if (prototype !== Object.prototype && prototype !== null) {
        return value;
      }

      const localized: Record<string, unknown> = {};
      for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
        localized[key] = this.localizeAll(item);
      }
      return localized as T;
    }

    return value;
  };

  private interpolate(template: string, params: Record<string, string | number>): string {
    return template.replace(/\{(\w+)\}/g, (match, name: string) =>
      Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match,
    );
  }

  private applyDocumentLanguage(language: Language): void {
    const html = this.document.documentElement;
    html.lang = language;
    html.dir = language === 'ar' ? 'rtl' : 'ltr';
    html.classList.toggle('lang-ar', language === 'ar');
    html.classList.toggle('lang-en', language === 'en');
  }
}
