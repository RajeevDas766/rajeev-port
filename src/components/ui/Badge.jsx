import Icon from './Icon';

const VARIANT_CLASSES = {
  primary: 'bg-light-surface-variant text-light-primary border border-light-primary',
  primarySoft: 'bg-light-surface-variant text-light-primary border border-transparent',
  secondary:
    'bg-light-secondary-container text-light-on-secondary-container border border-light-secondary',
  secondarySoft:
    'bg-light-secondary-container text-light-on-secondary-container border border-transparent',
  neutral: 'bg-light-surface-container text-light-on-surface border border-light-outline-variant',
  neutralSoft:
    'bg-light-surface-container text-light-on-surface-variant border border-transparent',
  mutedBordered:
    'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant',
};

const SIZE_CLASSES = {
  sm: 'px-2 py-0.5 text-label-sm',
  md: 'px-2.5 py-1 text-label-md',
  lg: 'px-3 py-1 text-label-md',
};

export default function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  icon,
  className = '',
}) {
  return (
    <span
      className={`inline-flex items-center gap-gutter-xs rounded font-label shrink-0 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim()}
    >
      {icon && <Icon name={icon} size="sm" />}
      <span>{children}</span>
    </span>
  );
}
