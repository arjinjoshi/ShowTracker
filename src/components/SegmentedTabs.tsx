interface SegmentedTabsProps<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}

/** A pill-shaped segmented control used for every list switcher in the app. */
const SegmentedTabs = <T extends string>({ options, value, onChange, label }: SegmentedTabsProps<T>) => (
  <div
    role="tablist"
    aria-label={label}
    className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full [scrollbar-width:none] border border-line bg-surface p-1"
  >
    {options.map((opt) => {
      const active = opt.value === value;
      return (
        <button
          key={opt.value}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(opt.value)}
          className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            active ? "bg-accent text-accent-ink" : "text-muted hover:text-fg"
          }`}
        >
          {opt.label}
        </button>
      );
    })}
  </div>
);

export default SegmentedTabs;
