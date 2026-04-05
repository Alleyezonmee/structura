import { useEffect, useState } from "react";
import { getResumeById, updateResume } from "../../store/resumeStore";

function generateEntryId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function EducationSection({ resumeId }) {
  const [entries, setEntries] = useState([]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!resumeId) {
      setEntries([]);
      setIsVisible(true);
      return;
    }

    const resume = getResumeById(resumeId);
    setEntries(resume?.education || []);
    setIsVisible(resume?.visibleSections?.education ?? true);
  }, [resumeId]);

  const saveEntries = (nextEntries) => {
    setEntries(nextEntries);
    updateResume(resumeId, { education: nextEntries });
  };

  const handleFieldChange = (entryId, field, value) => {
    const nextEntries = entries.map((entry) =>
      entry.id === entryId ? { ...entry, [field]: value } : entry
    );

    saveEntries(nextEntries);
  };

  const handleToggleVisible = (checked) => {
    setIsVisible(checked);
    const resume = getResumeById(resumeId);
    updateResume(resumeId, {
      visibleSections: {
        ...resume.visibleSections,
        education: checked,
      },
    });
  };

  const handleAddEntry = () => {
    const newEntry = {
      id: generateEntryId(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      grade: "",
    };

    saveEntries([newEntry, ...entries]);
  };

  const handleRemoveEntry = (entryId) => {
    const nextEntries = entries.filter((entry) => entry.id !== entryId);
    saveEntries(nextEntries);
  };

  return (
    <div className="card" style={{ marginTop: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <h2 className="card-header" style={{ margin: 0 }}>Education</h2>
          <label style={{ display: "flex", alignItems: "center", gap: "8px", color: "#555", fontSize: "0.95rem" }}>
            <input type="checkbox" checked={isVisible} onChange={(event) => handleToggleVisible(event.target.checked)} />
            Include in resume
          </label>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleAddEntry}>
          Add Education
        </button>
      </div>

      {entries.length === 0 ? (
        <p style={{ margin: 0, color: "#555" }}>No education entries yet.</p>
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
              Institution name
            </label>
            <input
              type="text"
              value={entry.institution}
              onChange={(event) => handleFieldChange(entry.id, "institution", event.target.value)}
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
              Degree
            </label>
            <input
              type="text"
              value={entry.degree}
              onChange={(event) => handleFieldChange(entry.id, "degree", event.target.value)}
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
              Field of Study
            </label>
            <input
              type="text"
              value={entry.field}
              onChange={(event) => handleFieldChange(entry.id, "field", event.target.value)}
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
          </div>

          <div style={{ marginBottom: "12px", width: "100%" }}>
            <label style={{
              display: "block",
              fontSize: "0.82rem",
              color: "var(--color-text-secondary)",
              marginBottom: "4px",
              fontWeight: 500,
            }}>
              Grade / CGPA
            </label>
            <input
              type="text"
              value={entry.grade}
              onChange={(event) => handleFieldChange(entry.id, "grade", event.target.value)}
              placeholder="Optional"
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
        </div>
      ))}
    </div>
  );
}

export default EducationSection;
