'use client';

import type { MouseEvent, ReactNode } from 'react';
import { Briefcase, Mail, MapPin } from 'lucide-react';
import { siFacebook, siGithub, type SimpleIcon } from 'simple-icons';
import {
  configuredFooterNavigation,
  configuredFooterSocialLinks,
  footerContactDetails,
  footerProfile,
  type FooterContactIcon,
  type FooterSocialPlatform,
} from '@/lib/footer-data';

const linkedInPath =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

function BrandIcon({ icon, className }: { icon: SimpleIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={icon.path} />
    </svg>
  );
}

function SocialIcon({
  platform,
  className,
}: {
  platform: FooterSocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case 'github':
      return <BrandIcon icon={siGithub} className={className} />;
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d={linkedInPath} />
        </svg>
      );
    case 'facebook':
      return <BrandIcon icon={siFacebook} className={className} />;
    case 'email':
    default:
      return <Mail className={className} aria-hidden="true" />;
  }
}

function ContactIcon({
  icon,
  className,
}: {
  icon: FooterContactIcon;
  className?: string;
}) {
  if (icon === 'location') return <MapPin className={className} aria-hidden="true" />;
  if (icon === 'availability') return <Briefcase className={className} aria-hidden="true" />;
  return <Mail className={className} aria-hidden="true" />;
}

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-background/55">
      {children}
    </h2>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.location.hash !== href) window.history.replaceState(null, '', href);
  };

  return (
    <footer className="border-t border-background/10 bg-foreground text-background transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <section aria-labelledby="footer-developer" className="sm:col-span-2 lg:col-span-5">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-background/20 bg-background/10 text-sm font-semibold tracking-tight"
              >
                {footerProfile.brand}
              </span>
              <div>
                <h3 id="footer-developer" className="text-lg font-semibold tracking-tight">
                  {footerProfile.name}
                </h3>
                <p className="mt-1 text-sm text-background/60">{footerProfile.title}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-background/65">
              {footerProfile.description}
            </p>
          </section>

          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <FooterHeading>Quick Navigation</FooterHeading>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {configuredFooterNavigation.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => handleNavigation(event, link.href)}
                    className="group inline-flex items-center gap-2 text-sm text-background/65 transition-colors duration-200 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/40 focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
                  >
                    <span className="h-px w-0 bg-background/50 transition-all duration-200 group-hover:w-3" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-label="Social links" className="lg:col-span-2">
            <FooterHeading>Connect</FooterHeading>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {configuredFooterSocialLinks.map((link) => {
                const isExternal = link.href.startsWith('http');

                return (
                  <a
                    key={link.platform}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={link.label}
                    title={link.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-background/15 bg-background/[0.06] text-background/70 transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-background/35 hover:bg-background/10 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/40 focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
                  >
                    <SocialIcon platform={link.platform} className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </section>

          <section aria-label="Contact information" className="lg:col-span-3">
            <FooterHeading>Contact</FooterHeading>
            <div className="mt-5 space-y-3">
              {footerContactDetails.map((detail) => (
                <div key={detail.label} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-background/15 bg-background/[0.06] text-background/70">
                    <ContactIcon icon={detail.icon} className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-background/45">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="mt-0.5 block break-all text-sm text-background/75 transition-colors duration-200 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/40 focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-background/75">{detail.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-10 border-t border-background/10 pt-6 text-center text-xs text-background/55">
          <p>
            &copy; {currentYear} {footerProfile.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
