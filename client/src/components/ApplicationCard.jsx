const formatDate = (dateStr) => {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function ApplicationCard({ application, onEdit, onDelete }) {
  const statusClass = application.status.toLowerCase();

  return (
    <article className="app-card">
      <div className="app-card-top">
        <div>
          <h3>{application.role}</h3>
          <p className="company-name">
            {application.company} · <span>{application.jobType}</span> ·{" "}
            <span>{application.location || "Unspecified"}</span>
          </p>
        </div>
        <span className={`badge badge-${statusClass}`}>{application.status}</span>
      </div>

      <div className="app-meta">
        <span>Applied: {formatDate(application.appliedDate)}</span>
        {application.followUpDate && (
          <span>Follow-up: {formatDate(application.followUpDate)}</span>
        )}
        {application.jobUrl && (
          <a href={application.jobUrl} target="_blank" rel="noreferrer">
            Job Link ↗
          </a>
        )}
      </div>

      {application.notes && <p className="app-notes">{application.notes}</p>}

      <div className="app-card-actions">
        <button
          type="button"
          className="btn btn-small btn-secondary"
          onClick={() => onEdit(application)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-small btn-danger"
          onClick={() => onDelete(application._id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}