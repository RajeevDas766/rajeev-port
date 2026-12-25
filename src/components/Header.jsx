import { NAV_LINKS } from '../data/portfolioData';
import Button from './ui/Button';

export default function Header({ profile, activeSection, onOpenAi }) {
  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-[1240px] mx-auto px-gutter-md lg:px-gutter-xl py-3 flex flex-wrap items-center justify-between gap-gutter-md">
        <a
          href="#overview"
          className="inline-flex items-center gap-gutter-sm group rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary text-light-on-primary font-display text-title-md transition-transform duration-state-change ease-state-change group-hover:-translate-y-0.5">
            {profile.initials}
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface leading-none">
              {profile.name}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {profile.role}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-gutter-xs bg-light-surface-container-low p-1 rounded border border-light-outline-variant"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`px-3 py-1.5 rounded font-label text-label-md border transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isActive
                    ? 'bg-light-surface-container-lowest text-light-primary border-light-outline-variant'
                    : 'text-light-on-surface hover:bg-light-surface-container-lowest hover:text-light-primary border-transparent'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <Button id="toggle-ai-header" variant="accent" iconLeft="smart_toy" onClick={onOpenAi}>
          Assistant
        </Button>
      </div>

      {/* Mobile section links */}
      <nav
        aria-label="Section shortcuts"
        className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-md py-2 flex items-center gap-gutter-sm overflow-x-auto no-scrollbar"
      >
        <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
          Sections:
        </span>
        {NAV_LINKS.filter((link) => link.id !== 'overview').map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a
              key={link.id}
              href={link.href}
              aria-current={isActive ? 'true' : undefined}
              className={`px-2.5 py-1 rounded border font-label text-label-sm shrink-0 transition-colors ${
                isActive
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface'
              }`}
            >
              {link.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
