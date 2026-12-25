const SIZE_CLASSES = {
  sm: 'text-body-md',
  md: 'text-title-md',
  lg: 'text-title-lg',
};

const TONE_CLASSES = {
  inherit: '',
  primary: 'text-light-primary',
  secondary: 'text-light-secondary',
  muted: 'text-light-on-surface-variant',
};

export default function Icon({ name, size = 'md', tone = 'inherit', className = '' }) {
  return (
    <span
      className={`material-symbols-outlined shrink-0 ${SIZE_CLASSES[size]} ${TONE_CLASSES[tone]} ${className}`.trim()}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
