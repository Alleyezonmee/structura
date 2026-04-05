import { useEffect, useState } from "react";
import { getResumeById, updateResume } from "../../store/resumeStore";

function generateEntryId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const PROFICIENCY_OPTIONS = ["Beginner", "Conversational", "Fluent", "Native"];

function LanguagesSection({ resumeId }) {
  const [entries, setEntries] = useState([]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!resumeId) {
      setEntries([]);
      setIsVisible(true);
      return;
    }

    const resume = getResumeById(resumeId);
    setEntries(resume?.languages || []);
    setIsVisible(resume?.visibleSections?.languages ?? true);
  }, [resumeId]);

  const saveEntries = (nextEntries) => {
    setEntries(nextEntries);
    updateResume(resumeId, { languages: nextEntries });
  };

  const handleToggleVisible = (checked) => {
    setIsVisible(checked);
    const resume = getResumeById(resumeId);
    updateResume(resumeId, {
      visibleSections: {
        ...resume.visibleSections,
        languages: checked,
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
      name: "",
      proficiency: "Beginner",
    };

    saveEntries([newEntry, ...entries]);
  };

  const handleRemoveEntry = (entryId) => {
    const nextEntries = entries.filter((entry) => entry.id !== entryId);
    saveEntries(nextEntries);
  };

  return (
    <section style={{ marginTop: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "16px" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: "1.25rem" }}>Languages</h2>
          <label style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px", color: "#555", fontSize: "0.95rem" }}>
            <input type="checkbox" checked={isVisible} onChange={(event) => handleToggleVisible(event.target.checked)} />
            Include this section in resume
          </label>
        </div>
        <button type="button" onClick={handleAddEntry} style={{ padding: "8px 14px", cursor: "pointer" }}>
          Add Language
        </button>
      </div>

      {entries.length === 0 ? (
        <p style={{ margin: 0, color: "#555" }}>No language entries yet.</p>
      ) : null}

      {entries.map((entry) => (
        <div key={entry.id} style={{ marginBottom: "24px", padding: "16px", border: "1px solid #e1e1e1", borderRadius: "8px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <strong>Language</strong>
            <button
              type="button"
              onClick={() => handleRemoveEntry(entry.id)}
              style={{ cursor: "pointer", background: "transparent", border: "none", color: "#d33", fontSize: "0.95rem" }}
            >
              Remove
            </button>
          </div>

          <label style={{ display: "block", marginBottom: "12px" }}>
            Language Name
            <input
              type="text"
              value={entry.name}
              onChange={(event) => handleFieldChange(entry.id, "name", event.target.value)}
              style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
            />
          </label>

          <label style={{ display: "block", marginBottom: "12px" }}>
            Proficiency
            <select
              value={entry.proficiency}
              onChange={(event) => handleFieldChange(entry.id, "proficiency", event.target.value)}
              style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
            >
              {PROFICIENCY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>
      ))}
    </section>
  );
}

export default LanguagesSection;
