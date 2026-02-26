export default function Header() {
  return (
    <header className="dashboard-header">
      <p className="brand" aria-label="WealthUp">
        <span className="brand-accent">wealth</span>up
      </p>
      <div className="header-row">
        <div>
          <h1 className="title">
            Good Morning, <strong>Ankit!</strong>
          </h1>
          <p className="subtitle">
            At <strong>28</strong>, your income is strong, but your wealth
            efficiency is lagging.
          </p>
        </div>
        <span className="verified-pill" role="status" aria-label="Verified Analysis">
          <span className="shield" aria-hidden="true">
            ✓
          </span>
          Verified Analysis
        </span>
      </div>
    </header>
  );
}
