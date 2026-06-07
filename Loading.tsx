import type { FilterOption } from '../types';

type FilterPanelProps = {
  areaFilter: string;
  purposeFilter: string;
  areaOptions: FilterOption[];
  purposeOptions: FilterOption[];
  disabled: boolean;
  onAreaChange: (value: string) => void;
  onPurposeChange: (value: string) => void;
};

export function FilterPanel({
  areaFilter,
  purposeFilter,
  areaOptions,
  purposeOptions,
  disabled,
  onAreaChange,
  onPurposeChange,
}: FilterPanelProps) {
  return (
    <section className="filter-panel" aria-label="条件を選ぶ">
      <div className="filter-group">
        <h2>エリア</h2>
        <div className="chip-row" role="group" aria-label="エリアフィルター">
          {areaOptions.map((option) => (
            <button
              className={`filter-chip ${areaFilter === option.value ? 'is-selected' : ''}`}
              type="button"
              key={option.value}
              aria-pressed={areaFilter === option.value}
              disabled={disabled}
              onClick={() => onAreaChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h2>目的</h2>
        <div className="chip-row" role="group" aria-label="目的フィルター">
          {purposeOptions.map((option) => (
            <button
              className={`filter-chip ${purposeFilter === option.value ? 'is-selected' : ''}`}
              type="button"
              key={option.value}
              aria-pressed={purposeFilter === option.value}
              disabled={disabled}
              onClick={() => onPurposeChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
