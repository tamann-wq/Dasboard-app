const PageHeader = ({ title, children }) => (
  <div className="mb-8 max-w-2xl">
    <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
    <p className="mt-3 leading-relaxed text-muted">{children}</p>
  </div>
);

export default PageHeader;
