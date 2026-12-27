import { useRef, type KeyboardEvent } from 'react';

export interface SegmentedTab<T extends string> {
  id: T;
  label: string;
  /** Used below the `sm` breakpoint when the label is too long. */
  shortLabel?: string;
}

interface SegmentedTabsProps<T extends string> {
  tabs: SegmentedTab<T>[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  /** Prefix for tab ids; the panel is expected at `${idPrefix}-panel`. */
  idPrefix: string;
  /** Tonal step behind the tabs, one above the surface they sit on. */
  trackClassName?: string;
}

/** Material 3 pill tabs with an indicator that slides to the selected tab. */
export function SegmentedTabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
  idPrefix,
  trackClassName = 'bg-surface-container',
}: SegmentedTabsProps<T>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.id === value),
  );

  function handleKeyDown(event: KeyboardEvent) {
    const last = tabs.length - 1;
    let next: number;
    if (event.key === 'ArrowRight') next = selectedIndex === last ? 0 : selectedIndex + 1;
    else if (event.key === 'ArrowLeft') next = selectedIndex === 0 ? last : selectedIndex - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  }

  return (
    <div className={`rounded-full p-1 ${trackClassName}`}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className="relative grid"
        style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 rounded-full bg-secondary-container transition-transform duration-240 ease-standard"
          style={{
            width: `${100 / tabs.length}%`,
            transform: `translateX(${selectedIndex * 100}%)`,
          }}
        />
        {tabs.map((tab, index) => {
          const selected = index === selectedIndex;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                refs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${idPrefix}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${idPrefix}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(tab.id)}
              className={`relative min-h-11 rounded-full px-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-140 sm:px-4 sm:text-[15px] ${
                selected
                  ? 'text-on-secondary-container'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tab.shortLabel ? (
                <>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </>
              ) : (
                tab.label
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
