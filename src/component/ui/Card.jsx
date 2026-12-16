const Card = ({ title, action, className = "", children }) => (
  <section className={`min-w-0 rounded-xl border border-line bg-white p-5 sm:p-6 ${className}`}>
    {title && (
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        {action}
      </div>
    )}
    {children}
  </section>
);

export default Card;
