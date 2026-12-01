import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Footer } from './core/layout/footer/footer';
import { Header } from './core/layout/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, TranslatePipe],
  host: { class: 'flex min-h-dvh flex-col' },
  template: `
    <a
      href="#main-content"
      class="sr-only z-50 rounded-pill bg-success px-4 py-2 text-sm font-semibold focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
    >
      {{ 'common.skipToContent' | translate }}
    </a>

    <app-header />

    <main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
      <router-outlet />
    </main>

    <app-footer />
  `,
})
export class App {}
