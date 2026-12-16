const Tabs = ({ label, tabs, active, onChange }) => (
  <div role="group" aria-label={label} className="mb-6 flex gap-6 overflow-x-auto border-b border-line">
    {tabs.map((tab) => (
      <button
        key={tab}
        type="button"
        aria-pressed={active === tab}
        onClick={() => onChange(tab)}
        className={`border-b-3 px-1 py-3 text-sm font-medium whitespace-nowrap transition-colors -outline-offset-2 ${
          active === tab
            ? "border-brand text-ink"
            : "border-transparent text-muted hover:border-line hover:text-ink"
        }`}
      >
        {tab}
      </button>
    ))}
  </div>
);

export default Tabs;
