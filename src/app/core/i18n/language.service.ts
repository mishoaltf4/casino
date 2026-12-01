import { DOCUMENT, Service, computed, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export type LanguageCode = 'ka' | 'en';

export interface Language {
  readonly code: LanguageCode;
  /** Shown in its own language, so it is never translated. */
  readonly label: string;
}

export const LANGUAGES: readonly Language[] = [
  { code: 'ka', label: 'ქართული' },
  { code: 'en', label: 'English' },
];

export const DEFAULT_LANGUAGE: LanguageCode = 'ka';

/** Holds the active UI language and tells ngx-translate to switch to it. */
@Service()
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly translate = inject(TranslateService);
  private readonly currentCode = signal<LanguageCode>(DEFAULT_LANGUAGE);

  readonly languages = LANGUAGES;
  readonly code = this.currentCode.asReadonly();
  readonly current = computed(
    () => LANGUAGES.find((l) => l.code === this.currentCode()) ?? LANGUAGES[0],
  );

  setLanguage(code: LanguageCode): void {
    this.currentCode.set(code);
    this.translate.use(code);
    this.document.documentElement.lang = code;
  }
}
