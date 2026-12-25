export default function SectionHeader({
  eyebrow,
  title,
  size = 'display',
  description,
  actions,
  className = '',
}) {
  const titleClass =
    size === 'headline'
      ? 'font-headline text-headline-lg text-light-on-surface'
      : 'font-display text-display-md-mobile md:text-display-md text-light-on-surface';

  const hasRightSide = Boolean(description || actions);

  return (
    <div
      className={`border-b border-light-outline-variant pb-gutter-md ${
        hasRightSide ? 'flex flex-col md:flex-row md:items-end justify-between gap-gutter-md' : ''
      } ${className}`.trim()}
    >
      <div>
        <span className="font-label text-label-md text-light-secondary uppercase tracking-wider">
          {eyebrow}
        </span>
        <h2 className={titleClass}>{title}</h2>
      </div>
      {description && (
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
          {description}
        </p>
      )}
      {actions}
    </div>
  );
}
