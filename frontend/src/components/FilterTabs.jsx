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
                ? 'bg-[#687B63] text-[#FFFFFF] dark:bg-[#82997B] dark:text-[#141513]'
                : 'border border-[#EAE9E4] bg-[#FFFFFF] text-[#777873] hover:border-[#D5D4CD] hover:text-[#20211F] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#9D9E96] dark:hover:border-[#3A3C35] dark:hover:text-[#F2F1EC]'
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`text-xs ${
                  isActive
                    ? 'text-[#EEF1EA] dark:text-[#141513]/80'
                    : 'text-[#777873]/80 dark:text-[#9D9E96]/80'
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
