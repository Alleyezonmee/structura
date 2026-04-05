import { useEffect, useState } from "react";
import { getResumeById, updateResume } from "../../store/resumeStore";

function generateEntryId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function ProjectsSection({ resumeId }) {
  const [entries, setEntries] = useState([]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!resumeId) {
      setEntries([]);
      setIsVisible(true);
      return;
    }

    const resume = getResumeById(resumeId);
    setEntries(resume?.projects || []);
    setIsVisible(resume?.visibleSections?.projects ?? true);
  }, [resumeId]);

  const saveEntries = (nextEntries) => {
    setEntries(nextEntries);
    updateResume(resumeId, { projects: nextEntries });
  };

  const handleToggleVisible = (checked) => {
    setIsVisible(checked);
    const resume = getResumeById(resumeId);
    updateResume(resumeId, {
      visibleSections: {
        ...resume.visibleSections,
        projects: checked,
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
      description: "",
      techStack: "",
      link: "",
    };

    saveEntries([newEntry, ...entries]);
  };

  const handleRemoveEntry = (entryId) => {
    const nextEntries = entries.filter((entry) => entry.id !== entryId);
    saveEntries(nextEntries);
  };

  return (
    <section style={{ marginTop: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: "1.25rem" }}>Projects</h2>
          <label style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px", fontSize: "0.95rem", color: "#555" }}>
            <input type="checkbox" checked={isVisible} onChange={(event) => handleToggleVisible(event.target.checked)} />
            Include this section in resume
          </label>
        </div>
        <button type="button" onClick={handleAddEntry} style={{ padding: "8px 14px", cursor: "pointer" }}>
          Add Project
        </button>
      </div>

      {entries.length === 0 ? (
        <p style={{ margin: 0, color: "#555" }}>No project entries yet.</p>
      ) : null}

      {entries.map((entry) => (
        <div key={entry.id} style={{ marginBottom: "24px", padding: "16px", border: "1px solid #e1e1e1", borderRadius: "8px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <strong>Project</strong>
            <button
              type="button"
              onClick={() => handleRemoveEntry(entry.id)}
              style={{ cursor: "pointer", background: "transparent", border: "none", color: "#d33", fontSize: "0.95rem" }}
            >
              Remove
            </button>
          </div>

          <label style={{ display: "block", marginBottom: "12px" }}>
            Project name
            <input
              type="text"
              value={entry.name}
              onChange={(event) => handleFieldChange(entry.id, "name", event.target.value)}
              style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
            />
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

          <label style={{ display: "block", marginBottom: "12px" }}>
            Tech stack
            <input
              type="text"
              value={entry.techStack}
              onChange={(event) => handleFieldChange(entry.id, "techStack", event.target.value)}
              style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
            />
          </label>

          <label style={{ display: "block", marginBottom: "12px" }}>
            Project Link
            <input
              type="url"
              value={entry.link}
              onChange={(event) => handleFieldChange(entry.id, "link", event.target.value)}
              placeholder="Optional"
              style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
            />
          </label>
        </div>
      ))}
    </section>
  );
}

export default ProjectsSection;
