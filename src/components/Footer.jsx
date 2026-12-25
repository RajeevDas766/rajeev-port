import { NAV_LINKS } from '../data/portfolioData';
import Icon from './ui/Icon';

export default function Footer({ profile }) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-2 border-light-on-surface bg-light-surface-container-low mt-gutter-lg">
      <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-5 flex flex-col gap-gutter-md">
            <a
              href="#overview"
              className="inline-flex items-center gap-gutter-sm self-start group rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary text-light-on-primary font-display text-title-md transition-transform duration-state-change ease-state-change group-hover:-translate-y-0.5">
                {profile.initials}
              </span>
              <span className="flex flex-col">
                <span className="font-headline text-title-lg text-light-on-surface leading-tight">
                  {profile.name}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {profile.role}
                </span>
              </span>
            </a>

            <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
              Full-stack web developer based in {profile.fullLocation}. Focused on clean
              architecture, responsive interfaces, and reliable APIs.
            </p>

            <span className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded bg-light-surface-variant text-light-primary border border-light-primary font-label text-label-sm">
              <span
                className="w-2 h-2 rounded-full bg-light-primary shrink-0"
                aria-hidden="true"
              />
              <span>{profile.availability}</span>
            </span>
          </div>

          {/* Navigation Column */}
          <nav
            aria-label="Footer navigation"
            className="lg:col-span-3 flex flex-col gap-gutter-sm"
          >
            <h2 className="font-label text-label-md text-light-secondary uppercase tracking-wider">
              Explore
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-gutter-md gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1.5 font-body text-body-md text-light-on-surface-variant hover:text-light-primary transition-colors rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect Column */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <h2 className="font-label text-label-md text-light-secondary uppercase tracking-wider">
              Connect
            </h2>
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors break-all rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Icon name="mail" size="sm" tone="primary" />
                <span>{profile.email}</span>
              </a>
              <a
                href={profile.phoneHref}
                className="inline-flex items-center gap-2 font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors self-start rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Icon name="call" size="sm" tone="primary" />
                <span>{profile.phone}</span>
              </a>
              <span className="inline-flex items-center gap-2 font-body text-body-md text-light-on-surface-variant">
                <Icon name="location_on" size="sm" tone="muted" />
                <span>{profile.fullLocation}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm">
              {profile.quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <span>{link.label}</span>
                  <Icon name="arrow_outward" size="sm" tone="primary" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-12 sm:pb-0">
          <p className="font-label text-label-sm text-light-on-surface-variant">
            &copy; {year} {profile.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-on-surface hover:-translate-y-0.5 transition-all duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Back to top</span>
            <Icon name="arrow_upward" size="sm" tone="primary" />
          </button>
        </div>
      </div>
    </footer>
  );
}
