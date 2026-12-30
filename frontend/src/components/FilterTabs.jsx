export default function FilterTabs({ tabs, activeTab, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Filter discussions"
      className="flex flex-wrap items-center gap-1.5"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-[#4E6249] text-[#FFFFFF] dark:bg-[#8FA888] dark:text-[#141513]'
                : 'border border-[#DDDCD4] bg-[#FFFFFF] text-[#5C5E58] hover:border-[#C5C4BA] hover:text-[#1D1E1C] dark:border-[#2F312B] dark:bg-[#1C1D1A] dark:text-[#B0B2A9] dark:hover:border-[#42453C] dark:hover:text-[#F4F3EE]'
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`text-xs ${
                  isActive
                    ? 'text-[#E7ECE2] dark:text-[#141513]/80'
                    : 'text-[#5C5E58]/85 dark:text-[#B0B2A9]/85'
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
