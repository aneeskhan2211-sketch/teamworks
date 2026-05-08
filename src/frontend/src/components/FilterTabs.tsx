interface FilterTabsProps {
  tabs: string[];
  active: string;
  onChange: (tab: string) => void;
}

export default function FilterTabs({
  tabs,
  active,
  onChange,
}: FilterTabsProps) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto">
      {tabs.map((tab) => (
        <button
          type="button"
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors duration-150 border ${
            active === tab
              ? "bg-primary text-primary-foreground border-primary"
              : "text-muted-foreground border-border hover:text-foreground hover:bg-accent"
          }`}
          data-ocid="filter.tab"
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
