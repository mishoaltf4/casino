import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon } from '../../../../shared/ui/icon/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { MAIN_NAV_ITEMS } from './nav-items';

@Component({
  selector: 'app-main-nav',
  imports: [RouterLink, RouterLinkActive, Icon, TranslatePipe],
  host: { class: 'block border-t border-line' },
  template: `
    <nav
      [attr.aria-label]="'header.nav.label' | translate"
      class="page-container flex h-11 items-center gap-4"
    >
      <ul class="scrollbar-none -mx-1 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
        @for (item of items; track item.path) {
          <li class="shrink-0">
            <a
              [routerLink]="item.path"
              routerLinkActive="text-fg after:scale-x-100"
              ariaCurrentWhenActive="page"
              class="relative flex h-11 items-center gap-1.5 px-2.5 text-xs font-semibold whitespace-nowrap text-fg-muted uppercase transition-colors after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-success after:transition-transform hover:text-fg"
            >
              @if (item.highlight) {
                <span class="font-extrabold tracking-tight text-[#ff3355] italic">{{
                  item.labelKey | translate
                }}</span>
                <span
                  class="rounded-sm bg-brand px-1 py-px text-[9px] leading-tight font-bold text-fg not-italic"
                  >{{ 'header.nav.new' | translate }}</span
                >
              } @else {
                {{ item.labelKey | translate }}
              }
            </a>
          </li>
        }
      </ul>

      <a
        routerLink="/promotions"
        routerLinkActive="text-fg"
        ariaCurrentWhenActive="page"
        class="flex shrink-0 items-center gap-2 text-xs font-semibold text-fg-muted uppercase transition-colors hover:text-fg"
      >
        <app-icon name="megaphone" [size]="16" />
        <span>{{ 'header.nav.promotions' | translate }}</span>
        <span
          class="grid size-5 place-items-center rounded-full bg-success text-[10px] font-bold text-fg"
        >
          {{ promotionsCount() }}
          <span class="sr-only">{{ 'header.nav.activePromotions' | translate }}</span>
        </span>
      </a>
    </nav>
  `,
})
export class MainNav {
  readonly promotionsCount = input(0);

  protected readonly items = MAIN_NAV_ITEMS;
}
