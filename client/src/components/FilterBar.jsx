const STATUS_TABS = ["All", "Applied", "Screening", "Interview", "Offer", "Rejected"];

export default function FilterBar({ status, search, onStatusChange, onSearchChange }) {
  return (
    <section className="filter-bar">
      <div className="tabs" role="tablist" aria-label="Filter by status">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={status === tab}
            className={`tab-btn ${status === tab ? "active" : ""}`}
            onClick={() => onStatusChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <input
        type="search"
        className="search-input"
        placeholder="Search by company or role..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search applications"
      />
    </section>
  );
}