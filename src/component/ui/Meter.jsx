const Meter = ({ label, value, max = 100, display }) => (
  <div>
    <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
      <span>{label}</span>
      <span className="font-semibold tabular-nums">{display}</span>
    </div>
    <div
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuetext={display}
      className="h-2 overflow-hidden rounded-full bg-brand-soft"
    >
      <div className="h-full rounded-full bg-brand" style={{ width: `${(value / max) * 100}%` }} />
    </div>
  </div>
);

export default Meter;
