export interface FooterLink {
  /** Translation key, resolved with the `t` pipe. */
  readonly labelKey: string;
  readonly path: string;
}

export interface FooterPartner {
  readonly id: string;
  /** Short initials shown in the logo placeholder. */
  readonly initials: string;
  /** Translation key, resolved with the `t` pipe. */
  readonly nameKey: string;
}

/** Static footer content. Logos are rendered as text until brand assets are added. */
export const FOOTER_CONTENT = {
  /** Brand names — not translated. */
  paymentMethods: [
    'VISA',
    'Mastercard',
    'TBC Bank',
    'Bank of Georgia',
    'Liberty',
    'Apple Pay',
    'eMoney',
    'Pay Box',
  ],
  links: [
    { labelKey: 'footer.links.about', path: '/about' },
    { labelKey: 'footer.links.terms', path: '/terms' },
    { labelKey: 'footer.links.privacy', path: '/privacy' },
    { labelKey: 'footer.links.regulation', path: '/responsible-gaming' },
    { labelKey: 'footer.links.cashdesks', path: '/cashdesks' },
    { labelKey: 'footer.links.contact', path: '/contact' },
  ] satisfies FooterLink[],
  partners: [
    { id: 'gff', initials: 'GF', nameKey: 'footer.partnerNames.gff' },
    { id: 'dinamo', initials: 'DT', nameKey: 'footer.partnerNames.dinamo' },
    { id: 'league', initials: 'BL', nameKey: 'footer.partnerNames.basketballLeague' },
    { id: 'racing', initials: 'RS', nameKey: 'footer.partnerNames.racing' },
  ] satisfies FooterPartner[],
  contact: {
    phoneDisplay: '(032) 2 90 44 44',
    phoneHref: 'tel:+995322904444',
  },
  ageLimit: '25+',
} as const;
