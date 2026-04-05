import { useEffect, useState } from "react";
import { getResumeById, updateResume } from "../../store/resumeStore";

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function CustomSectionsManager({ resumeId }) {
  const [sections, setSections] = useState([]);

  useEffect(() => {
    if (!resumeId) {
      setSections([]);
      return;
    }

    const resume = getResumeById(resumeId);
    setSections(resume?.customSections || []);
  }, [resumeId]);

  const saveSections = (nextSections) => {
    setSections(nextSections);
    updateResume(resumeId, { customSections: nextSections });
  };

  const handleAddSection = () => {
    const nextSections = [
      {
        id: generateId(),
        title: "",
        visible: true,
        entries: [],
      },
      ...sections,
    ];

    saveSections(nextSections);
  };

  const handleRemoveSection = (sectionId) => {
    const nextSections = sections.filter((section) => section.id !== sectionId);
    saveSections(nextSections);
  };

  const handleSectionFieldChange = (sectionId, field, value) => {
    const nextSections = sections.map((section) =>
      section.id === sectionId ? { ...section, [field]: value } : section
    );

    saveSections(nextSections);
  };

  const handleToggleSectionVisible = (sectionId, checked) => {
    const nextSections = sections.map((section) =>
      section.id === sectionId ? { ...section, visible: checked } : section
    );

    saveSections(nextSections);
  };

  const handleAddEntry = (sectionId) => {
    const nextSections = sections.map((section) => {
      if (section.id !== sectionId) {
        return section;
      }

      return {
        ...section,
        entries: [
          {
            id: generateId(),
            entryTitle: "",
            description: "",
            link: "",
          },
          ...(section.entries || []),
        ],
      };
    });

    saveSections(nextSections);
  };

  const handleEntryFieldChange = (sectionId, entryId, field, value) => {
    const nextSections = sections.map((section) => {
      if (section.id !== sectionId) {
        return section;
      }

      return {
        ...section,
        entries: (section.entries || []).map((entry) =>
          entry.id === entryId ? { ...entry, [field]: value } : entry
        ),
      };
    });

    saveSections(nextSections);
  };

  const handleRemoveEntry = (sectionId, entryId) => {
    const nextSections = sections.map((section) => {
      if (section.id !== sectionId) {
        return section;
      }

      return {
        ...section,
        entries: (section.entries || []).filter((entry) => entry.id !== entryId),
      };
    });

    saveSections(nextSections);
  };

  return (
    <div className="card" style={{ marginTop: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "16px" }}>
        <div>
          <h2 className="card-header" style={{ margin: 0 }}>Custom Sections</h2>
          <p style={{ margin: "8px 0 0", color: "#555", fontSize: "0.95rem" }}>
            Add reusable content sections like Publications, Volunteer Work, or Portfolio.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleAddSection}>
          Add New Section
        </button>
      </div>

      {sections.length === 0 ? (
        <p style={{ margin: 0, color: "#555" }}>No custom sections yet.</p>
      ) : null}

      {sections.map((section) => (
        <div key={section.id} className="card" style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "16px" }}>
            <div style={{ flex: 1 }}>
              <label style={{
                display: "block",
                fontSize: "0.82rem",
                color: "var(--color-text-secondary)",
                marginBottom: "4px",
                fontWeight: 500,
              }}>
                Section Title
              </label>
              <input
                type="text"
                value={section.title}
                onChange={(event) => handleSectionFieldChange(section.id, "title", event.target.value)}
                placeholder="Section title"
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
              <label style={{ display: "flex", alignItems: "center", gap: "8px", color: "#555", fontSize: "0.95rem" }}>
                <input
                  type="checkbox"
                  checked={section.visible !== false}
                  onChange={(event) => handleToggleSectionVisible(section.id, event.target.checked)}
                />
                Show this section in preview
              </label>
            </div>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => handleRemoveSection(section.id)}
            >
              Remove Section
            </button>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleAddEntry(section.id)}
            >
              Add Entry
            </button>
          </div>

          {(section.entries || []).length === 0 ? (
            <p style={{ margin: 0, color: "#555" }}>No entries yet.</p>
          ) : null}

          {(section.entries || []).map((entry) => (
            <div key={entry.id} className="card" style={{ marginBottom: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "12px" }}>
                <strong style={{ display: "block" }}>Entry</strong>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleRemoveEntry(section.id, entry.id)}
                >
                  Remove Entry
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
                  Entry Title
                </label>
                <input
                  type="text"
                  value={entry.entryTitle}
                  onChange={(event) => handleEntryFieldChange(section.id, entry.id, "entryTitle", event.target.value)}
                  placeholder="Entry title"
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
                  onChange={(event) => handleEntryFieldChange(section.id, entry.id, "description", event.target.value)}
                  placeholder="Description"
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

              <div style={{ marginBottom: "12px", width: "100%" }}>
                <label style={{
                  display: "block",
                  fontSize: "0.82rem",
                  color: "var(--color-text-secondary)",
                  marginBottom: "4px",
                  fontWeight: 500,
                }}>
                  Link (optional)
                </label>
                <input
                  type="url"
                  value={entry.link || ""}
                  onChange={(event) => handleEntryFieldChange(section.id, entry.id, "link", event.target.value)}
                  placeholder="https://"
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
      ))}
    </div>
  );
}

export default CustomSectionsManager;
