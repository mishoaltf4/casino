import { Component, ElementRef, inject, signal } from '@angular/core';
import { Icon } from '../../../../shared/ui/icon/icon';
import { LanguageCode, LanguageService } from '../../../i18n/language.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-language-switcher',
  imports: [Icon, TranslatePipe],
  host: {
    class: 'relative block',
    '(document:click)': 'onDocumentClick($event)',
    '(keydown.escape)': 'close(true)',
  },
  template: `
    <button
      #trigger
      type="button"
      aria-haspopup="true"
      aria-controls="language-menu"
      [attr.aria-expanded]="open()"
      [attr.aria-label]="('header.language' | translate) + ': ' + language.current().label"
      class="flex h-9 items-center gap-1.5 rounded-pill bg-surface-hover px-3 text-xs font-bold uppercase transition-colors hover:bg-surface-active"
      (click)="toggle()"
    >
      {{ language.code() }}
      <app-icon name="chevron-down" [size]="14" [class.rotate-180]="open()" class="transition-transform" />
    </button>

    @if (open()) {
      <ul
        id="language-menu"
        class="absolute end-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-xl border border-line bg-surface-hover py-1 shadow-xl shadow-black/40"
      >
        @for (lang of language.languages; track lang.code) {
          <li>
            <button
              type="button"
              [attr.lang]="lang.code"
              [attr.aria-current]="lang.code === language.code() ? 'true' : null"
              class="flex w-full items-center justify-between px-4 py-2 text-start text-sm text-fg-muted transition-colors hover:bg-surface-active hover:text-fg aria-[current=true]:text-fg"
              (click)="select(lang.code)"
            >
              {{ lang.label }}
              @if (lang.code === language.code()) {
                <app-icon name="check" [size]="14" />
              }
            </button>
          </li>
        }
      </ul>
    }
  `,
})
export class LanguageSwitcher {
  protected readonly language = inject(LanguageService);
  protected readonly open = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected toggle(): void {
    this.open.update((isOpen) => !isOpen);
  }

  protected select(code: LanguageCode): void {
    this.language.setLanguage(code);
    this.close(true);
  }

  protected close(restoreFocus = false): void {
    if (!this.open()) return;
    this.open.set(false);
    if (restoreFocus) {
      this.host.nativeElement.querySelector('button')?.focus();
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }
}
