import portraitImg from '../assets/rajeev-portrait.jpg';
import Badge from './ui/Badge';
import Button from './ui/Button';
import Icon from './ui/Icon';

export default function HeroSection({ profile, projectCount, onOpenAi }) {
  return (
    <section
      id="overview"
      className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center animate-fade-up"
    >
      <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
        <div className="inline-flex flex-wrap items-center gap-gutter-sm">
          <Badge variant="primary" size="lg" icon="terminal">
            {profile.role}
          </Badge>
          <Badge variant="mutedBordered" size="lg" icon="location_on">
            {profile.location}
          </Badge>
        </div>

        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
          {profile.headline}
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          {profile.bio}
        </p>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <Button href="#projects" variant="primary" size="lg" iconRight="arrow_downward">
            {projectCount ? `View ${projectCount} Projects` : 'View Projects'}
          </Button>

          <Button href="#skills" variant="secondary" size="lg">
            Tech Stack
          </Button>

          <Button
            id="hero-ask-ai"
            variant="accentSoft"
            size="lg"
            iconLeft="auto_awesome"
            onClick={onOpenAi}
          >
            Ask Assistant
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-outline-variant max-w-lg">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span
                className={`font-headline text-headline-md tabular-nums ${
                  stat.tone === 'secondary' ? 'text-light-secondary' : 'text-light-primary'
                }`}
              >
                {stat.value}
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Portrait Card */}
      <div className="lg:col-span-5 flex justify-center lg:justify-end">
        <div className="relative w-full max-w-[380px] animate-portrait-float">
          <div className="absolute -top-4 right-0 md:-top-6 md:-right-6 z-20 w-24 h-24 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full animate-orbit-spin" aria-hidden="true">
              <defs>
                <path
                  id="circlePath"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <circle cx="50" cy="50" r="44" fill="#F8FAF4" stroke="#003B1B" strokeWidth="1.5" />
              <text
                fill="#003B1B"
                fontFamily="Fira Code, monospace"
                fontSize="9.5"
                fontWeight="600"
                letterSpacing="1.6"
              >
                <textPath href="#circlePath">MERN STACK • REACT.JS • NEXT.JS • </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Icon name="code" size="lg" tone="secondary" />
            </div>
          </div>

          <div className="rounded bg-light-surface-container-lowest border-2 border-light-on-surface p-3 offset-frame transition-transform duration-surface-enter ease-surface-enter hover:-translate-y-1">
            <div className="relative overflow-hidden rounded-sm border border-light-outline-variant bg-light-surface-container aspect-[4/5]">
              <img
                src={portraitImg}
                alt={`${profile.name} — ${profile.role}`}
                className="w-full h-full object-cover object-center transition-transform duration-surface-enter ease-surface-enter hover:scale-105"
              />
            </div>
            <div className="pt-3 flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface">
                  {profile.name}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {profile.role}
                </span>
              </div>
              <Badge variant="primary" size="sm" className="px-2.5 py-1">
                {profile.availability}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
