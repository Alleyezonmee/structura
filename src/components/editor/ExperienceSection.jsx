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
    <div className="card" style={{ marginTop: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <h2 className="card-header" style={{ margin: 0 }}>Experience</h2>
          <label style={{ display: "flex", alignItems: "center", gap: "8px", color: "#555", fontSize: "0.95rem" }}>
            <input type="checkbox" checked={isVisible} onChange={(event) => handleToggleVisible(event.target.checked)} />
            Include in resume
          </label>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleAddEntry}>
          Add Experience
        </button>
      </div>

      {entries.length === 0 ? (
        <p style={{ margin: 0, color: "#555" }}>No experience entries yet.</p>
      ) : null}

      {entries.map((entry) => (
        <div key={entry.id} className="card" style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <strong>Entry</strong>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => handleRemoveEntry(entry.id)}
            >
              Remove
            </button>
          </div>

          <div style={{ marginBottom: "12px", width: "100%" }}>
            <label style={{
              display: "block",
              fontSize: "0.82rem",
              color: "var(--color-text-secondary)",
              marginBottom: "4px",
              fontWeight: 500,
            }}>
              Company name
            </label>
            <input
              type="text"
              value={entry.company}
              onChange={(event) => handleFieldChange(entry.id, "company", event.target.value)}
              style={{
                display: "block",
                width: "100%",
                boxSizing: "border-box",
                padding: "8px 12px",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.95rem",
                fontFamily: "inherit",
                color: "var(--color-text-primary)",
                outline: "none",
              }}
              onFocus={(e) => e.target.style.border = "1px solid var(--color-accent)"}
              onBlur={(e) => e.target.style.border = "1px solid var(--color-border)"}
            />
          </div>

          <div style={{ marginBottom: "12px", width: "100%" }}>
            <label style={{
              display: "block",
              fontSize: "0.82rem",
              color: "var(--color-text-secondary)",
              marginBottom: "4px",
              fontWeight: 500,
            }}>
              Role / Job Title
            </label>
            <input
              type="text"
              value={entry.role}
              onChange={(event) => handleFieldChange(entry.id, "role", event.target.value)}
              style={{
                display: "block",
                width: "100%",
                boxSizing: "border-box",
                padding: "8px 12px",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.95rem",
                fontFamily: "inherit",
                color: "var(--color-text-primary)",
                outline: "none",
              }}
              onFocus={(e) => e.target.style.border = "1px solid var(--color-accent)"}
              onBlur={(e) => e.target.style.border = "1px solid var(--color-border)"}
            />
          </div>

          <div style={{ marginBottom: "12px", width: "100%" }}>
            <label style={{
              display: "block",
              fontSize: "0.82rem",
              color: "var(--color-text-secondary)",
              marginBottom: "4px",
              fontWeight: 500,
            }}>
              Location
            </label>
            <input
              type="text"
              value={entry.location}
              onChange={(event) => handleFieldChange(entry.id, "location", event.target.value)}
              style={{
                display: "block",
                width: "100%",
                boxSizing: "border-box",
                padding: "8px 12px",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.95rem",
                fontFamily: "inherit",
                color: "var(--color-text-primary)",
                outline: "none",
              }}
              onFocus={(e) => e.target.style.border = "1px solid var(--color-accent)"}
              onBlur={(e) => e.target.style.border = "1px solid var(--color-border)"}
            />
          </div>

          <div style={{ display: "flex", gap: "12px", width: "100%", marginBottom: "12px" }}>
            <div style={{ flex: 1 }}>
              <label style={{
                display: "block",
                fontSize: "0.82rem",
                color: "var(--color-text-secondary)",
                marginBottom: "4px",
                fontWeight: 500,
              }}>
                Start Date
              </label>
              <input
                type="text"
                value={entry.startDate}
                onChange={(event) => handleFieldChange(entry.id, "startDate", event.target.value)}
                placeholder="Month Year"
                style={{
                  display: "block",
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "8px 12px",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.95rem",
                  fontFamily: "inherit",
                  color: "var(--color-text-primary)",
                  outline: "none",
                }}
                onFocus={(e) => e.target.style.border = "1px solid var(--color-accent)"}
                onBlur={(e) => e.target.style.border = "1px solid var(--color-border)"}
              />
            </div>

            <div style={{ flex: 1 }}>
              <label style={{
                display: "block",
                fontSize: "0.82rem",
                color: "var(--color-text-secondary)",
                marginBottom: "4px",
                fontWeight: 500,
              }}>
                End Date
              </label>
              <input
                type="text"
                value={entry.endDate}
                onChange={(event) => handleFieldChange(entry.id, "endDate", event.target.value)}
                placeholder="Month Year"
                disabled={entry.current}
                style={{
                  display: "block",
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "8px 12px",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.95rem",
                  fontFamily: "inherit",
                  color: "var(--color-text-primary)",
                  outline: "none",
                  opacity: entry.current ? 0.5 : 1,
                }}
                onFocus={(e) => e.target.style.border = "1px solid var(--color-accent)"}
                onBlur={(e) => e.target.style.border = "1px solid var(--color-border)"}
              />
            </div>
          </div>

          <div style={{ marginBottom: "12px", width: "100%" }}>
            <label style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "0.82rem",
              color: "var(--color-text-secondary)",
              fontWeight: 500,
              marginBottom: 0,
            }}>
              <input
                type="checkbox"
                checked={entry.current}
                onChange={(event) => handleToggleCurrent(entry.id, event.target.checked)}
                style={{
                  margin: 0,
                }}
              />
              Currently working here
            </label>
          </div>

          <div style={{ marginBottom: "12px", width: "100%" }}>
            <label style={{
              display: "block",
              fontSize: "0.82rem",
              color: "var(--color-text-secondary)",
              marginBottom: "4px",
              fontWeight: 500,
            }}>
              Description
            </label>
            <textarea
              value={entry.description}
              onChange={(event) => handleFieldChange(entry.id, "description", event.target.value)}
              style={{
                display: "block",
                width: "100%",
                boxSizing: "border-box",
                minHeight: "80px",
                resize: "vertical",
                padding: "8px 12px",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.95rem",
                fontFamily: "inherit",
                color: "var(--color-text-primary)",
                outline: "none",
              }}
              onFocus={(e) => e.target.style.border = "1px solid var(--color-accent)"}
              onBlur={(e) => e.target.style.border = "1px solid var(--color-border)"}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default ExperienceSection;
