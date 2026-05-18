type Props = {
  items: string[];
  active: number;
  onSelect: (i: number) => void;
};

export function SegmentedControl({ items, active, onSelect }: Props) {
  return (
    <div className="flex bg-surface/70 backdrop-blur-sm border border-border-soft rounded-xl p-1">
      {items.map((label, i) => {
        const isActive = i === active;
        return (
          <button
            key={label}
            onClick={() => onSelect(i)}
            className={
              "flex-1 px-2 py-1.5 rounded-[9px] text-[13px] tracking-[0.2px] cursor-pointer select-none transition " +
              (isActive
                ? "bg-accent text-bg font-bold"
                : "text-muted font-semibold")
            }
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
