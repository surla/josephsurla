export interface ProfileLink {
  label: string;
  /** The address as shown on the page. */
  display: string;
  href: string;
}

/** Profiles listed in the contact section, most important first. */
export const profileLinks: ProfileLink[] = [
  {
    label: 'LinkedIn',
    display: 'linkedin.com/in/josephsurla',
    href: 'https://www.linkedin.com/in/josephsurla',
  },
  {
    label: 'GitHub',
    display: 'github.com/surla',
    href: 'https://github.com/surla',
  },
];
