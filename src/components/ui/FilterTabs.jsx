import Button from './Button';

export default function FilterTabs({ items, activeId, onChange, ariaLabel }) {
  return (
    <div
      className="flex flex-wrap items-center gap-gutter-xs"
      role="group"
      aria-label={ariaLabel}
    >
      {items.map((item) => {
        const isActive = activeId === item.id;
        return (
          <Button
            key={item.id}
            size="sm"
            variant={isActive ? 'chipActive' : 'chipLow'}
            aria-pressed={isActive}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </Button>
        );
      })}
    </div>
  );
}
