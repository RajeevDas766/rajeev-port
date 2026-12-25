import { useMemo, useState } from 'react';
import { PROJECT_FILTERS } from '../data/portfolioData';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import Badge from './ui/Badge';
import Button from './ui/Button';
import Card from './ui/Card';
import FilterTabs from './ui/FilterTabs';
import SectionHeader from './ui/SectionHeader';

export default function ProjectsSection({ projects }) {
  const { ref, visible } = useRevealOnScroll();
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedIds, setExpandedIds] = useState(() => new Set());

  const filtersWithCounts = useMemo(
    () =>
      PROJECT_FILTERS.map((filter) =>
        filter.id === 'all'
          ? { ...filter, label: `All (${projects.length})` }
          : filter
      ),
    [projects.length]
  );

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.stack === activeFilter);

  const toggleProject = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={`scroll-mt-24 flex flex-col gap-gutter-lg reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <SectionHeader
        eyebrow="Selected Work"
        title="MERN & Full-Stack Projects"
        actions={
          <FilterTabs
            items={filtersWithCounts}
            activeId={activeFilter}
            onChange={setActiveFilter}
            ariaLabel="Filter projects by stack"
          />
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {visibleProjects.map((project) => {
          const isExpanded = expandedIds.has(project.id);
          const detailsId = `project-details-${project.id}`;
          const cardVariant = project.featured
            ? 'elevated'
            : project.strongBorder
              ? 'strong'
              : 'interactive';

          return (
            <Card
              key={project.id}
              as="article"
              variant={cardVariant}
              className="h-full flex flex-col justify-between gap-gutter-md transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
            >
              <div className="flex flex-col gap-gutter-sm">
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <span className="font-label text-label-md text-light-secondary">
                      {project.eyebrow}
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface mt-1">
                      {project.title}
                    </h3>
                  </div>
                  {project.badge && (
                    <Badge
                      variant={project.badgeTone === 'primary' ? 'primarySoft' : 'neutralSoft'}
                      size="sm"
                    >
                      {project.badge}
                    </Badge>
                  )}
                </header>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {project.description}
                </p>

                <div
                  id={detailsId}
                  aria-hidden={!isExpanded}
                  className={`accordion-panel ${isExpanded ? 'is-open' : ''}`}
                >
                  <div className="accordion-inner">
                    <p className="pt-gutter-sm border-t border-light-outline-variant font-body text-body-md text-light-on-surface-variant">
                      <span className="font-label text-label-sm text-light-primary uppercase tracking-wide mr-1.5">
                        Architecture:
                      </span>
                      {project.architecture}
                    </p>
                  </div>
                </div>
              </div>

              <footer className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-light-primary">
                  {project.stackSummary}
                </span>
                <Button
                  size="sm"
                  variant={project.featured ? 'primaryStatic' : 'subtle'}
                  iconRight={isExpanded ? 'expand_less' : 'expand_more'}
                  iconSize="sm"
                  aria-expanded={isExpanded}
                  aria-controls={detailsId}
                  onClick={() => toggleProject(project.id)}
                >
                  Architecture
                </Button>
              </footer>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
