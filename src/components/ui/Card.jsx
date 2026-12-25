const VARIANT_CLASSES = {
  default: 'bg-light-surface-container-lowest border border-light-outline-variant',
  interactive:
    'bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-on-surface',
  strong: 'bg-light-surface-container-lowest border border-light-on-surface',
  low: 'bg-light-surface-container-low border border-light-outline-variant',
  elevated: 'bg-light-surface-container-lowest border border-light-on-surface offset-frame',
  framed: 'bg-light-surface-container-lowest border-2 border-light-on-surface offset-frame',
  accentFramed:
    'bg-light-surface-container-lowest border-2 border-light-on-surface offset-frame-accent',
};

const PADDING_CLASSES = {
  sm: 'p-gutter-md',
  md: 'p-gutter-lg',
  lg: 'p-gutter-lg md:p-gutter-xl',
  xl: 'p-gutter-xl',
};

export default function Card({
  as = 'div',
  variant = 'default',
  padding = 'md',
  className = '',
  children,
  ...props
}) {
  const Tag = as;
  return (
    <Tag
      className={`rounded ${VARIANT_CLASSES[variant]} ${PADDING_CLASSES[padding]} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  );
}
