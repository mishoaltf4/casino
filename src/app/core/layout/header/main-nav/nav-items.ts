export interface NavItem {
  /** Translation key, resolved with the `t` pipe. */
  readonly labelKey: string;
  readonly path: string;
  /** Rendered as a branded wordmark with a "NEW" badge. */
  readonly highlight?: boolean;
}

export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  { labelKey: 'header.nav.sports', path: '/sports' },
  { labelKey: 'header.nav.live', path: '/live' },
  { labelKey: 'header.nav.slots', path: '/slots' },
  { labelKey: 'header.nav.casino', path: '/casino' },
  { labelKey: 'header.nav.alphajet', path: '/alphajet', highlight: true },
  { labelKey: 'header.nav.miniGames', path: '/mini-games' },
  { labelKey: 'header.nav.tableGames', path: '/table-games' },
  { labelKey: 'header.nav.poker', path: '/poker' },
];
