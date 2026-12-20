const STAT_ITEMS = [
  { key: "Total", label: "Total", color: "total" },
  { key: "Applied", label: "Applied", color: "applied" },
  { key: "Screening", label: "Screening", color: "screening" },
  { key: "Interview", label: "Interview", color: "interview" },
  { key: "Offer", label: "Offer", color: "offer" },
  { key: "Rejected", label: "Rejected", color: "rejected" },
];

export default function StatsCards({ stats }) {
  return (
    <section className="stats-grid" aria-label="Application statistics">
      {STAT_ITEMS.map(({ key, label, color }) => (
        <div key={key} className={`stat-card stat-${color}`}>
          <span className="stat-label">{label}</span>
          <span className="stat-value">{stats?.[key] ?? 0}</span>
        </div>
      ))}
    </section>
  );
}