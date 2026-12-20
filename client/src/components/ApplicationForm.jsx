import { useEffect, useState } from "react";

const INITIAL_FORM = {
  company: "",
  role: "",
  status: "Applied",
  jobType: "Internship",
  location: "Remote",
  jobUrl: "",
  appliedDate: new Date().toISOString().split("T")[0],
  followUpDate: "",
  notes: "",
};

export default function ApplicationForm({ editingApp, onSave, onClose, saving }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingApp) {
      setForm({
        company: editingApp.company || "",
        role: editingApp.role || "",
        status: editingApp.status || "Applied",
        jobType: editingApp.jobType || "Internship",
        location: editingApp.location || "",
        jobUrl: editingApp.jobUrl || "",
        appliedDate: editingApp.appliedDate
          ? new Date(editingApp.appliedDate).toISOString().split("T")[0]
          : "",
        followUpDate: editingApp.followUpDate
          ? new Date(editingApp.followUpDate).toISOString().split("T")[0]
          : "",
        notes: editingApp.notes || "",
      });
    } else {
      setForm(INITIAL_FORM);
    }
    setErrors({});
  }, [editingApp]);

  const validate = () => {
    const nextErrors = {};
    if (!form.company.trim()) nextErrors.company = "Company name is required";
    if (!form.role.trim()) nextErrors.role = "Role title is required";
    if (form.jobUrl.trim() && !/^https?:\/\/.+/.test(form.jobUrl.trim())) {
      nextErrors.jobUrl = "URL must start with http:// or https://";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      ...form,
      company: form.company.trim(),
      role: form.role.trim(),
      location: form.location.trim(),
      jobUrl: form.jobUrl.trim(),
      notes: form.notes.trim(),
      followUpDate: form.followUpDate || null,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editingApp ? "Edit Application" : "Add Application"}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label>
              Company *
              <input
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="e.g. Frigga Cloud Labs"
              />
              {errors.company && <span className="field-error">{errors.company}</span>}
            </label>

            <label>
              Role *
              <input
                name="role"
                value={form.role}
                onChange={handleChange}
                placeholder="e.g. Software Developer Intern"
              />
              {errors.role && <span className="field-error">{errors.role}</span>}
            </label>

            <label>
              Status
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="Applied">Applied</option>
                <option value="Screening">Screening</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </label>

            <label>
              Job Type
              <select name="jobType" value={form.jobType} onChange={handleChange}>
                <option value="Internship">Internship</option>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Contract">Contract</option>
              </select>
            </label>

            <label>
              Location
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Remote / Pune"
              />
            </label>

            <label>
              Applied Date
              <input
                type="date"
                name="appliedDate"
                value={form.appliedDate}
                onChange={handleChange}
              />
            </label>

            <label>
              Follow-Up Date
              <input
                type="date"
                name="followUpDate"
                value={form.followUpDate}
                onChange={handleChange}
              />
            </label>

            <label>
              Job Posting URL
              <input
                name="jobUrl"
                value={form.jobUrl}
                onChange={handleChange}
                placeholder="https://..."
              />
              {errors.jobUrl && <span className="field-error">{errors.jobUrl}</span>}
            </label>
          </div>

          <label className="full-width">
            Notes
            <textarea
              name="notes"
              rows={3}
              value={form.notes}
              onChange={handleChange}
              placeholder="Recruiter contact, interview prep, next steps..."
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : editingApp ? "Save Changes" : "Add Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}