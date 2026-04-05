import { useEffect, useState } from "react";
import { getResumeById, updateResume } from "../../store/resumeStore";

function generateEntryId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function AwardsSection({ resumeId }) {
  const [entries, setEntries] = useState([]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!resumeId) {
      setEntries([]);
      setIsVisible(true);
      return;
    }

    const resume = getResumeById(resumeId);
    setEntries(resume?.awards || []);
    setIsVisible(resume?.visibleSections?.awards ?? true);
  }, [resumeId]);

  const saveEntries = (nextEntries) => {
    setEntries(nextEntries);
    updateResume(resumeId, { awards: nextEntries });
  };

  const handleToggleVisible = (checked) => {
    setIsVisible(checked);
    const resume = getResumeById(resumeId);
    updateResume(resumeId, {
      visibleSections: {
        ...resume.visibleSections,
        awards: checked,
      },
    });
  };

  const handleFieldChange = (entryId, field, value) => {
    const nextEntries = entries.map((entry) =>
      entry.id === entryId ? { ...entry, [field]: value } : entry
    );

    saveEntries(nextEntries);
  };

  const handleAddEntry = () => {
    const newEntry = {
      id: generateEntryId(),
      title: "",
      issuer: "",
      date: "",
      description: "",
    };

    saveEntries([newEntry, ...entries]);
  };

  const handleRemoveEntry = (entryId) => {
    const nextEntries = entries.filter((entry) => entry.id !== entryId);
    saveEntries(nextEntries);
  };

  return (
    <div className="card" style={{ marginTop: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <h2 className="card-header" style={{ margin: 0 }}>Awards</h2>
          <label style={{ display: "flex", alignItems: "center", gap: "8px", color: "#555", fontSize: "0.95rem" }}>
            <input type="checkbox" checked={isVisible} onChange={(event) => handleToggleVisible(event.target.checked)} />
            Include in resume
          </label>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleAddEntry}>
          Add Award
        </button>
      </div>

      {entries.length === 0 ? (
        <p style={{ margin: 0, color: "#555" }}>No awards yet.</p>
      ) : null}

      {entries.map((entry) => (
        <div key={entry.id} className="card" style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <strong>Award</strong>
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
              Award Title
            </label>
            <input
              type="text"
              value={entry.title}
              onChange={(event) => handleFieldChange(entry.id, "title", event.target.value)}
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
              Issuing Organization
            </label>
            <input
              type="text"
              value={entry.issuer}
              onChange={(event) => handleFieldChange(entry.id, "issuer", event.target.value)}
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
              Date
            </label>
            <input
              type="text"
              value={entry.date}
              onChange={(event) => handleFieldChange(entry.id, "date", event.target.value)}
              placeholder="e.g. June 2025"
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

export default AwardsSection;
