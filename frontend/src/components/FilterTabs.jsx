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
                ? 'bg-[#30263A] text-[#FFFFFF] dark:bg-[#B5A3CC] dark:text-[#18131E]'
                : 'border border-[#E2DCEB] bg-[#FFFFFF] text-[#5E516E] hover:border-[#C5B9D4] hover:text-[#30263A] dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#C4B9D2] dark:hover:border-[#4F4060] dark:hover:text-[#F7F5FA]'
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`text-xs ${
                  isActive
                    ? 'text-[#EAE5F0] dark:text-[#18131E]/80'
                    : 'text-[#5E516E]/85 dark:text-[#C4B9D2]/85'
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
