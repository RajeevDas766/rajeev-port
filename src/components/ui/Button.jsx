import { forwardRef } from 'react';
import Icon from './Icon';

const BASE_CLASSES =
  'inline-flex items-center justify-center rounded border font-body transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

const VARIANT_CLASSES = {
  primary:
    'bg-light-primary text-light-on-primary border-light-primary text-label-lg hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-light-primary',
  primaryStatic:
    'bg-light-primary text-light-on-primary border-light-primary text-label-lg hover:opacity-95 focus-visible:outline-light-primary',
  secondary:
    'bg-light-surface-container-lowest text-light-on-surface border-light-on-surface text-label-lg hover:-translate-y-0.5 hover:bg-light-surface-container-low focus-visible:outline-light-primary',
  subtle:
    'bg-light-surface-container-low text-light-on-surface border-light-outline-variant text-label-lg hover:border-light-primary focus-visible:outline-light-primary',
  accent:
    'bg-light-secondary text-light-on-secondary border-light-secondary text-label-lg hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-light-secondary',
  accentSoft:
    'bg-light-secondary-container text-light-on-secondary-container border-light-secondary text-label-lg hover:-translate-y-0.5 focus-visible:outline-light-secondary',
  chipActive:
    'bg-light-primary text-light-on-primary border-light-primary font-label text-label-md focus-visible:outline-light-primary',
  chipLow:
    'bg-light-surface-container-low text-light-on-surface border-light-outline-variant font-label text-label-md hover:border-light-primary focus-visible:outline-light-primary',
  chipLight:
    'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant font-label text-label-md hover:border-light-primary hover:text-light-primary focus-visible:outline-light-primary',
  chipAccent:
    'bg-light-secondary-container text-light-on-secondary-container border-light-secondary font-label text-label-md hover:bg-light-secondary hover:text-light-on-secondary focus-visible:outline-light-secondary',
  icon:
    'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-on-surface focus-visible:outline-light-primary',
};

const SIZE_CLASSES = {
  sm: 'gap-gutter-xs px-3 py-1.5',
  md: 'gap-gutter-sm px-gutter-md py-2',
  lg: 'gap-gutter-sm px-gutter-lg py-3',
  chip: 'gap-gutter-xs px-gutter-md py-1.5',
  icon: 'w-9 h-9 p-0',
};

const Button = forwardRef(function Button(
  {
    href,
    type = 'button',
    variant = 'primary',
    size = 'md',
    iconLeft,
    iconRight,
    iconSize = 'md',
    className = '',
    children,
    ...props
  },
  ref
) {
  const classes =
    `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  const content = (
    <>
      {iconLeft && <Icon name={iconLeft} size={iconSize} />}
      {children && <span>{children}</span>}
      {iconRight && <Icon name={iconRight} size={iconSize} />}
    </>
  );

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} type={type} className={classes} {...props}>
      {content}
    </button>
  );
});

export default Button;
