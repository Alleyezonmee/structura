import { useEffect, useState } from "react";
import { getResumeById, updateResume } from "../../store/resumeStore";

function generateEntryId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function ExperienceSection({ resumeId }) {
  const [entries, setEntries] = useState([]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!resumeId) {
      setEntries([]);
      setIsVisible(true);
      return;
    }

    const resume = getResumeById(resumeId);
    setEntries(resume?.experience || []);
    setIsVisible(resume?.visibleSections?.experience ?? true);
  }, [resumeId]);

  const saveEntries = (nextEntries) => {
    setEntries(nextEntries);
    updateResume(resumeId, { experience: nextEntries });
  };

  const handleFieldChange = (entryId, field, value) => {
    const nextEntries = entries.map((entry) =>
      entry.id === entryId ? { ...entry, [field]: value } : entry
    );
    saveEntries(nextEntries);
  };

  const handleToggleCurrent = (entryId, checked) => {
    const nextEntries = entries.map((entry) => {
      if (entry.id !== entryId) {
        return entry;
      }

      return {
        ...entry,
        current: checked,
        endDate: checked ? "" : entry.endDate,
      };
    });

    saveEntries(nextEntries);
  };

  const handleToggleVisible = (checked) => {
    setIsVisible(checked);
    const resume = getResumeById(resumeId);
    updateResume(resumeId, {
      visibleSections: {
        ...resume.visibleSections,
        experience: checked,
      },
    });
  };

  const handleAddEntry = () => {
    const newEntry = {
      id: generateEntryId(),
      company: "",
      role: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };

    const nextEntries = [newEntry, ...entries];
    saveEntries(nextEntries);
  };

  const handleRemoveEntry = (entryId) => {
    const nextEntries = entries.filter((entry) => entry.id !== entryId);
    saveEntries(nextEntries);
  };

  return (
    <section style={{ marginTop: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "16px" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: "1.25rem" }}>Experience</h2>
          <label style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px", color: "#555", fontSize: "0.95rem" }}>
            <input type="checkbox" checked={isVisible} onChange={(event) => handleToggleVisible(event.target.checked)} />
            Include this section in resume
          </label>
        </div>
        <button type="button" onClick={handleAddEntry} style={{ padding: "8px 14px", cursor: "pointer" }}>
          Add Experience
        </button>
      </div>

      {entries.length === 0 ? (
        <p style={{ margin: 0, color: "#555" }}>No experience entries yet.</p>
      ) : null}

      {entries.map((entry) => (
        <div key={entry.id} style={{ marginBottom: "24px", padding: "16px", border: "1px solid #e1e1e1", borderRadius: "8px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <strong>Entry</strong>
            <button
              type="button"
              onClick={() => handleRemoveEntry(entry.id)}
              style={{ cursor: "pointer", background: "transparent", border: "none", color: "#d33", fontSize: "0.95rem" }}
            >
              Remove
            </button>
          </div>

          <label style={{ display: "block", marginBottom: "12px" }}>
            Company name
            <input
              type="text"
              value={entry.company}
              onChange={(event) => handleFieldChange(entry.id, "company", event.target.value)}
              style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
            />
          </label>

          <label style={{ display: "block", marginBottom: "12px" }}>
            Role / Job Title
            <input
              type="text"
              value={entry.role}
              onChange={(event) => handleFieldChange(entry.id, "role", event.target.value)}
              style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
            />
          </label>

          <label style={{ display: "block", marginBottom: "12px" }}>
            Location
            <input
              type="text"
              value={entry.location}
              onChange={(event) => handleFieldChange(entry.id, "location", event.target.value)}
              style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
            />
          </label>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
            <label style={{ display: "block" }}>
              Start Date
              <input
                type="text"
                value={entry.startDate}
                onChange={(event) => handleFieldChange(entry.id, "startDate", event.target.value)}
                placeholder="Month Year"
                style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
              />
            </label>

            <label style={{ display: "block" }}>
              End Date
              <input
                type="text"
                value={entry.endDate}
                onChange={(event) => handleFieldChange(entry.id, "endDate", event.target.value)}
                placeholder="Month Year"
                disabled={entry.current}
                style={{
                  width: "100%",
                  marginTop: "6px",
                  padding: "8px",
                  border: "1px solid #ccc",
                  borderRadius: "6px",
                  backgroundColor: entry.current ? "#f5f5f5" : "#fff",
                }}
              />
            </label>
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <input
              type="checkbox"
              checked={entry.current}
              onChange={(event) => handleToggleCurrent(entry.id, event.target.checked)}
            />
            Currently working here
          </label>

          <label style={{ display: "block", marginBottom: "12px" }}>
            Description
            <textarea
              value={entry.description}
              onChange={(event) => handleFieldChange(entry.id, "description", event.target.value)}
              rows="4"
              style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
            />
          </label>
        </div>
      ))}
    </section>
  );
}

export default ExperienceSection;
