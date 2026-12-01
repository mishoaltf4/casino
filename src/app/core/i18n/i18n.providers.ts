import { Provider } from '@angular/core';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { DEFAULT_LANGUAGE, LANGUAGES } from './language.service';

/** ngx-translate setup: loads `public/i18n/{lang}.json`. */
export function provideI18n(): Provider[] {
  return provideTranslateService({
    loader: provideTranslateHttpLoader({ prefix: 'i18n/', suffix: '.json' }),
    langs: LANGUAGES.map((l) => l.code),
    lang: DEFAULT_LANGUAGE,
    fallbackLang: DEFAULT_LANGUAGE,
  });
}
