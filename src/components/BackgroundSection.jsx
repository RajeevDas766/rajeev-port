import useRevealOnScroll from '../hooks/useRevealOnScroll';
import Badge from './ui/Badge';
import Card from './ui/Card';
import Icon from './ui/Icon';
import SectionHeader from './ui/SectionHeader';

export default function BackgroundSection({
  experienceAndCerts,
  educationDegrees,
  educationSchools,
}) {
  const { ref, visible } = useRevealOnScroll();

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <section id="experience" className="scroll-mt-24 lg:col-span-6 flex flex-col gap-gutter-lg">
        <SectionHeader
          eyebrow="Background"
          title="Experience & Certifications"
          size="headline"
        />

        {experienceAndCerts.map((item) => (
          <Card
            key={item.id}
            as="article"
            variant={item.elevated ? 'elevated' : 'low'}
            className="flex flex-col gap-gutter-sm"
          >
            <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                {item.icon && (
                  <Icon
                    name={item.icon}
                    size="lg"
                    tone={item.iconTone === 'secondary' ? 'secondary' : 'primary'}
                  />
                )}
                <h3 className="font-title text-title-lg text-light-on-surface">{item.title}</h3>
              </div>
              <span
                className={`font-label text-label-md ${
                  item.dateTone === 'primary'
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {item.date}
              </span>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {item.description}
            </p>
          </Card>
        ))}
      </section>

      <section id="education" className="scroll-mt-24 lg:col-span-6 flex flex-col gap-gutter-lg">
        <SectionHeader eyebrow="Academics" title="Education" size="headline" />

        <div className="grid grid-cols-1 gap-gutter-md">
          {educationDegrees.map((degree) => (
            <Card
              key={degree.id}
              as="article"
              className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-gutter-md"
            >
              <div>
                <h3 className="font-title text-title-md text-light-on-surface">{degree.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                  {degree.subtitle}
                </p>
              </div>
              <Badge
                variant={degree.borderedBadge ? 'primary' : 'primarySoft'}
                size="lg"
                className="tabular-nums"
              >
                {degree.badge}
              </Badge>
            </Card>
          ))}

          {educationSchools.map((school) => (
            <Card
              key={school.id}
              as="article"
              variant="low"
              className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-gutter-md"
            >
              <span className="font-title text-title-md text-light-on-surface">
                {school.title}
              </span>
              <Badge
                variant={school.tone === 'primary' ? 'primarySoft' : 'neutralSoft'}
                size="lg"
                className="tabular-nums"
              >
                {school.meta}
              </Badge>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
