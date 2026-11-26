export type FooterSocialPlatform = 'github' | 'linkedin' | 'facebook' | 'email';

export type FooterContactIcon = 'email' | 'location' | 'availability';

export interface FooterNavLink {
  label: string;
  href?: string;
}

export interface FooterSocialLink {
  platform: FooterSocialPlatform;
  label: string;
  href?: string;
}

export interface FooterContactDetail {
  icon: FooterContactIcon;
  label: string;
  value: string;
  href?: string;
}

export const footerProfile = {
  name: 'Francis Quintinita',
  brand: 'FQ',
  title: 'Full-Stack Developer',
  description:
    'Building modern, responsive, and user-friendly web and mobile applications through innovative solutions.',
};

export const footerNavigation: FooterNavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Tech Stack', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Experience' },
  { label: 'Education' },
  { label: 'Contact', href: '#contact' },
];

export const configuredFooterNavigation = footerNavigation.filter(
  (link): link is FooterNavLink & { href: string } => Boolean(link.href),
);

export const footerSocialLinks: FooterSocialLink[] = [
  { platform: 'github', label: 'GitHub', href: 'https://github.com/frncsq' },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/francis-quintinita-5b492b3ab',
  },
  { platform: 'facebook', label: 'Facebook' },
  { platform: 'email', label: 'Email', href: 'mailto:quintinitafrancis8@gmail.com' },
];

export const configuredFooterSocialLinks = footerSocialLinks.filter(
  (link): link is FooterSocialLink & { href: string } => Boolean(link.href),
);

export const footerContactDetails: FooterContactDetail[] = [
  {
    icon: 'email',
    label: 'Email',
    value: 'quintinitafrancis8@gmail.com',
    href: 'mailto:quintinitafrancis8@gmail.com',
  },
];
