import { useCallback, useEffect, useState } from "react";
import {
  fetchApplications,
  fetchStats,
  createApplication,
  updateApplication,
  deleteApplication,
} from "./api/applications";
import StatsCards from "./components/StatsCards";
import FilterBar from "./components/FilterBar";
import ApplicationCard from "./components/ApplicationCard";
import ApplicationForm from "./components/ApplicationForm";

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({ Total: 0 });
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [appsData, statsData] = await Promise.all([
        fetchApplications({ status: statusFilter, search }),
        fetchStats(),
      ]);
      setApplications(appsData);
      setStats(statsData);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not reach the server. Make sure the backend is running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    const timer = setTimeout(loadData, 200);
    return () => clearTimeout(timer);
  }, [loadData]);

  const handleOpenAdd = () => {
    setEditingApp(null);
    setShowForm(true);
  };

  const handleOpenEdit = (app) => {
    setEditingApp(app);
    setShowForm(true);
  };

  const handleSave = async (payload) => {
    setSaving(true);
    setError("");
    try {
      if (editingApp) {
        await updateApplication(editingApp._id, payload);
      } else {
        await createApplication(payload);
      }
      setShowForm(false);
      setEditingApp(null);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save application.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this application?")) return;
    setError("");
    try {
      await deleteApplication(id);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete application.");
    }
  };

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Job &amp; Internship Tracker</h1>
          <p className="subtitle">Organize your applications, interviews, and follow-ups.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleOpenAdd}>
          + Add Application
        </button>
      </header>

      <StatsCards stats={stats} />

      <FilterBar
        status={statusFilter}
        search={search}
        onStatusChange={setStatusFilter}
        onSearchChange={setSearch}
      />

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <p className="state-message">Loading applications...</p>
      ) : applications.length === 0 ? (
        <div className="empty-state">
          <p>No applications found.</p>
          <button type="button" className="btn btn-primary" onClick={handleOpenAdd}>
            Add your first application
          </button>
        </div>
      ) : (
        <section className="cards-list">
          {applications.map((app) => (
            <ApplicationCard
              key={app._id}
              application={app}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))}
        </section>
      )}

      {showForm && (
        <ApplicationForm
          editingApp={editingApp}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
          saving={saving}
        />
      )}
    </div>
  );
}