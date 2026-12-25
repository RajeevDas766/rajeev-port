import Icon from './Icon';

export default function AiQuickChips({ chips, label, onSelect }) {
  return (
    <div className="flex flex-wrap items-center gap-gutter-xs">
      {label && (
        <span className="font-label text-label-sm text-light-on-surface-variant mr-1">
          {label}
        </span>
      )}
      {chips.map((chip) => (
        <button
          key={chip.label}
          type="button"
          onClick={() => onSelect(chip)}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded font-label text-label-sm border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
            chip.featured
              ? 'bg-light-secondary-container text-light-on-secondary-container border-light-secondary hover:bg-light-secondary hover:text-light-on-secondary focus-visible:outline-light-secondary'
              : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary focus-visible:outline-light-primary'
          }`}
        >
          {chip.featured && <Icon name="auto_awesome" size="sm" />}
          <span>{chip.label}</span>
        </button>
      ))}
    </div>
  );
}
