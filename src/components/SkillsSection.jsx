import { useState } from 'react';
import { STACK_LAYERS } from '../data/portfolioData';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import Badge from './ui/Badge';
import Card from './ui/Card';
import FilterTabs from './ui/FilterTabs';
import Icon from './ui/Icon';
import SectionHeader from './ui/SectionHeader';

const CHIP_VARIANT = {
  primary: 'primary',
  secondary: 'secondary',
  neutral: 'neutral',
};

const BADGE_VARIANT = {
  primary: 'primarySoft',
  secondary: 'secondarySoft',
  neutral: 'neutral',
};

export default function SkillsSection({ skillGroups, stackBreakdown }) {
  const { ref, visible } = useRevealOnScroll();
  const [activeLayer, setActiveLayer] = useState('all');

  const visibleItems =
    activeLayer === 'all'
      ? stackBreakdown
      : stackBreakdown.filter((item) => item.layer === activeLayer);

  return (
    <section
      id="skills"
      ref={ref}
      className={`scroll-mt-24 flex flex-col gap-gutter-lg reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <SectionHeader
        eyebrow="Capabilities"
        title="Technical Skills & Tech Stack"
        description="Frameworks, languages, databases, and deployment tools used across shipped projects."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {skillGroups.map((group) => (
          <Card
            key={group.title}
            as="article"
            variant={group.elevated ? 'elevated' : 'default'}
            className="h-full flex flex-col gap-gutter-md"
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h3 className="font-title text-title-lg text-light-on-surface">{group.title}</h3>
              <Icon
                name={group.icon}
                size="lg"
                tone={group.iconTone === 'secondary' ? 'secondary' : 'primary'}
              />
            </header>
            <div className="flex flex-wrap gap-gutter-xs">
              {group.items.map((item) => (
                <Badge key={item.label} variant={CHIP_VARIANT[item.tone]}>
                  {item.label}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card variant="framed" padding="lg" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-primary text-light-on-primary shrink-0">
              <Icon name="stacks" size="md" />
            </span>
            <div>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Tech Stack Breakdown
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Filter by layer to inspect tools and where each has been used.
              </p>
            </div>
          </div>

          <FilterTabs
            items={STACK_LAYERS}
            activeId={activeLayer}
            onChange={setActiveLayer}
            ariaLabel="Filter tech stack by layer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {visibleItems.map((item) => (
            <Card
              key={item.id}
              as="article"
              variant="low"
              padding="sm"
              className="flex flex-col gap-gutter-sm transition-colors duration-state-change hover:border-light-primary/60"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">
                    {item.name}
                  </span>
                  <Badge variant={BADGE_VARIANT[item.badgeTone]} size="sm">
                    {item.badge}
                  </Badge>
                </div>
                <span className="font-label text-label-md text-light-primary tabular-nums shrink-0">
                  {item.proficiency}%
                </span>
              </div>
              <div
                className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden border border-light-outline-variant"
                role="progressbar"
                aria-label={`${item.name} proficiency`}
                aria-valuenow={item.proficiency}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={`h-full rounded-full transition-all duration-surface-enter ${
                    item.barTone === 'secondary' ? 'bg-light-secondary' : 'bg-light-primary'
                  }`}
                  style={{ width: `${item.proficiency}%` }}
                />
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {item.description}
              </p>
              <span className="font-label text-label-sm text-light-on-surface">{item.usedIn}</span>
            </Card>
          ))}
        </div>
      </Card>
    </section>
  );
}
