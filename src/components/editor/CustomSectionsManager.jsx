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
    <section style={{ marginTop: "32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "16px" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: "1.25rem" }}>Custom Sections</h2>
          <p style={{ margin: "8px 0 0", color: "#555", fontSize: "0.95rem" }}>
            Add reusable content sections like Publications, Volunteer Work, or Portfolio.
          </p>
        </div>
        <button type="button" onClick={handleAddSection} style={{ padding: "8px 14px", cursor: "pointer" }}>
          Add New Section
        </button>
      </div>

      {sections.length === 0 ? (
        <p style={{ margin: 0, color: "#555" }}>No custom sections yet.</p>
      ) : null}

      {sections.map((section) => (
        <div key={section.id} style={{ marginBottom: "24px", padding: "16px", border: "1px solid #e1e1e1", borderRadius: "8px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "16px" }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: "block", marginBottom: "12px" }}>
                Section Title
                <input
                  type="text"
                  value={section.title}
                  onChange={(event) => handleSectionFieldChange(section.id, "title", event.target.value)}
                  placeholder="Section title"
                  style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
                />
              </label>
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
              onClick={() => handleRemoveSection(section.id)}
              style={{ height: "40px", padding: "0 12px", cursor: "pointer", background: "transparent", border: "1px solid #d33", color: "#d33", borderRadius: "6px" }}
            >
              Remove Section
            </button>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <button
              type="button"
              onClick={() => handleAddEntry(section.id)}
              style={{ padding: "8px 14px", cursor: "pointer" }}
            >
              Add Entry
            </button>
          </div>

          {(section.entries || []).length === 0 ? (
            <p style={{ margin: 0, color: "#555" }}>No entries yet.</p>
          ) : null}

          {(section.entries || []).map((entry) => (
            <div key={entry.id} style={{ marginBottom: "18px", padding: "14px", backgroundColor: "#fafafa", borderRadius: "8px", border: "1px solid #eee" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "12px" }}>
                <strong style={{ display: "block" }}>Entry</strong>
                <button
                  type="button"
                  onClick={() => handleRemoveEntry(section.id, entry.id)}
                  style={{ cursor: "pointer", background: "transparent", border: "none", color: "#d33", fontSize: "0.95rem" }}
                >
                  Remove Entry
                </button>
              </div>

              <label style={{ display: "block", marginBottom: "12px" }}>
                Entry Title
                <input
                  type="text"
                  value={entry.entryTitle}
                  onChange={(event) => handleEntryFieldChange(section.id, entry.id, "entryTitle", event.target.value)}
                  placeholder="Entry title"
                  style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
                />
              </label>

              <label style={{ display: "block", marginBottom: "12px" }}>
                Description
                <textarea
                  rows="3"
                  value={entry.description}
                  onChange={(event) => handleEntryFieldChange(section.id, entry.id, "description", event.target.value)}
                  placeholder="Description"
                  style={{ width: "100%", marginTop: "6px", padding: "8px", border: "1px solid #ccc", borderRadius: "6px" }}
                />
              </label>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}

export default CustomSectionsManager;
