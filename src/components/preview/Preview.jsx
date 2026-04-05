import { useEffect, useState } from "react";
import { getResumeById, exportResumeAsJSON } from "../../store/resumeStore";
import { pdf } from "@react-pdf/renderer";
import ResumePDFDocument from "../../utils/ResumePDFDocument";

function Preview({ resumeId, lastUpdated }) {
  const [resume, setResume] = useState(null);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (!resumeId) {
      setResume(null);
      return;
    }

    setResume(getResumeById(resumeId));
  }, [resumeId, lastUpdated]);

  useEffect(() => {
    if (!resumeId) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setResume(getResumeById(resumeId));
    }, 500);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [resumeId]);

  if (!resumeId) {
    return <p>Resume ID is missing. Provide a valid resumeId to preview.</p>;
  }

  if (!resume) {
    return <p>Loading preview…</p>;
  }

  const {
    personalInfo,
    experience,
    education,
    skills,
    projects,
    certifications,
    languages,
    awards,
    customSections,
    visibleSections = {},
  } = resume;

  const visible = {
    summary: true,
    experience: true,
    education: true,
    skills: true,
    projects: true,
    certifications: true,
    languages: true,
    awards: true,
    customSections: true,
    ...visibleSections,
  };

  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.website,
  ].filter(Boolean);

  const sectionStyle = {
    marginTop: "24px",
  };

  const headingStyle = {
    fontSize: "1.05rem",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    marginBottom: "12px",
    borderBottom: "1px solid #d8d8d8",
    paddingBottom: "6px",
  };

  const handleExport = async () => {
    setExporting(true);

    const fileName = personalInfo.name
      ? `${personalInfo.name.trim().replace(/\s+/g, "_")}_Resume.pdf`
      : "Structura_Resume.pdf";

    try {
      const blob = await pdf(<ResumePDFDocument resume={resume} />).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = fileName;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("PDF export failed:", error);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <button
          type="button"
          onClick={handleExport}
          disabled={exporting}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--color-accent)",
            fontWeight: 600,
            fontSize: "0.95rem",
            cursor: "pointer",
            padding: "6px 12px",
            borderRadius: "var(--radius-sm)",
            transition: "background 0.2s ease, color 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "var(--color-accent)";
            e.target.style.color = "white";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "var(--color-accent)";
          }}
        >
          {exporting ? "Exporting..." : "Export as PDF"}
        </button>
        <button
          type="button"
          onClick={() => exportResumeAsJSON(resumeId)}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--color-text-secondary)",
            fontWeight: 600,
            fontSize: "0.95rem",
            cursor: "pointer",
            padding: "6px 12px",
            borderRadius: "var(--radius-sm)",
            transition: "background 0.2s ease, color 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "#5a6a65";
            e.target.style.color = "white";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "var(--color-text-secondary)";
          }}
        >
          Export as JSON
        </button>
      </div>

      <div
        id="resume-preview"
        style={{
          width: "100%",
          maxWidth: "850px",
          minHeight: "1122px",
          backgroundColor: "#ffffff",
          color: "#1b1b1b",
          padding: "32px",
          boxSizing: "border-box",
          boxShadow: "0 18px 40px rgba(0, 0, 0, 0.08)",
          border: "1px solid #e6e6e6",
          borderRadius: "10px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        }}
      >
      <article>
      <header style={{ marginBottom: "28px" }}>
        <h1
          style={{
            margin: 0,
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "2.4rem",
            lineHeight: 1.1,
          }}
        >
          {personalInfo.name || "Full Name"}
        </h1>
        <div
          style={{
            marginTop: "10px",
            color: "#4a4a4a",
            fontSize: "0.95rem",
            lineHeight: 1.6,
          }}
        >
          {contactItems.join(" | ")}
        </div>
      </header>

      {visible.summary && personalInfo.summary ? (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Summary</h2>
          <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{personalInfo.summary}</p>
        </section>
      ) : null}

      {visible.experience ? (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Experience</h2>
          {experience && experience.length > 0 ? (
            experience.map((item) => (
              <div key={item.id} style={{ marginBottom: "18px" }}>
                <div style={{ fontWeight: 700, fontSize: "1rem" }}>
                  {item.role || "Role"} at {item.company || "Company"}
                </div>
                <div style={{ color: "#555", fontSize: "0.95rem", marginBottom: "6px" }}>
                  {item.location ? `${item.location} · ` : ""}
                  {item.startDate || "Start"} - {item.current ? "Present" : item.endDate || "End"}
                </div>
                {item.description ? <p style={{ margin: "0", whiteSpace: "pre-wrap" }}>{item.description}</p> : null}
              </div>
            ))
          ) : null}
        </section>
      ) : null}

      {visible.education ? (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Education</h2>
          {education && education.length > 0 ? (
            education.map((item) => (
              <div key={item.id} style={{ marginBottom: "18px" }}>
                <div style={{ fontWeight: 700, fontSize: "1rem" }}>
                  {item.degree || "Degree"}{item.field ? ` in ${item.field}` : ""} at {item.institution || "Institution"}
                </div>
                <div style={{ color: "#555", fontSize: "0.95rem", marginBottom: "6px" }}>
                  {item.startDate || "Start"} - {item.endDate || "End"}
                </div>
                {item.grade ? <div style={{ color: "#555", fontSize: "0.95rem" }}>Grade: {item.grade}</div> : null}
              </div>
            ))
          ) : null}
        </section>
      ) : null}

      {visible.skills ? (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Skills</h2>
          {skills && skills.length > 0 ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {skills.map((item) => (
                <span
                  key={item.id}
                  style={{
                    fontSize: "0.92rem",
                    backgroundColor: "#f4f4f4",
                    color: "#333",
                    padding: "6px 10px",
                    borderRadius: "6px",
                  }}
                >
                  {item.name} {item.level ? `(${item.level})` : ""}
                </span>
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      {visible.languages ? (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Languages</h2>
          {languages && languages.length > 0 ? (
            <ul style={{ margin: 0, paddingLeft: "18px" }}>
              {languages.map((item) => (
                <li key={item.id} style={{ marginBottom: "6px" }}>
                  {item.name || "Language"} {item.proficiency ? `(${item.proficiency})` : ""}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      {visible.awards ? (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Awards</h2>
          {awards && awards.length > 0 ? (
            <div>
              {awards.map((item) => (
                <div key={item.id} style={{ marginBottom: "18px" }}>
                  <div style={{ fontWeight: 700, fontSize: "1rem" }}>{item.title || "Award Title"}</div>
                  <div style={{ color: "#555", fontSize: "0.95rem", margin: "4px 0" }}>
                    {item.issuer || "Issuing Organization"}{item.date ? ` · ${item.date}` : ""}
                  </div>
                  {item.description ? <p style={{ margin: "8px 0 0", whiteSpace: "pre-wrap" }}>{item.description}</p> : null}
                </div>
              ))}
            </div>
          ) : null}
        </section>
      ) : null}

      {visible.customSections && customSections && customSections.filter((section) => section.visible !== false).length > 0 ? (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Additional Sections</h2>
          {customSections
            .filter((section) => section.visible !== false)
            .map((section) => (
              <div key={section.id} style={{ marginBottom: "18px" }}>
                <div style={{ fontWeight: 700, fontSize: "1rem" }}>{section.title || "Section"}</div>
                {(section.entries || []).map((entry) => (
                  <div key={entry.id} style={{ marginTop: "10px" }}>
                    <div style={{ fontWeight: 700 }}>{entry.entryTitle || "Entry Title"}</div>
                    {entry.description ? <p style={{ margin: "6px 0 0", whiteSpace: "pre-wrap" }}>{entry.description}</p> : null}
                    {entry.link ? (
                      <a
                        href={entry.link}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: "var(--color-accent)", fontSize: "0.9rem", display: "inline-block", marginTop: "4px" }}
                      >
                        {entry.link}
                      </a>
                    ) : null}
                  </div>
                ))}
              </div>
            ))}
        </section>
      ) : null}

      {visible.projects ? (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Projects</h2>
          {projects && projects.length > 0 ? (
            projects.map((item) => (
              <div key={item.id} style={{ marginBottom: "18px" }}>
                <div style={{ fontWeight: 700 }}>{item.name || "Project"}</div>
                {item.techStack ? <div style={{ color: "#555", fontSize: "0.95rem", margin: "4px 0" }}>{item.techStack}</div> : null}
                {item.description ? <p style={{ margin: "8px 0 0", whiteSpace: "pre-wrap" }}>{item.description}</p> : null}
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noreferrer" style={{ color: "#1a73e8", display: "inline-block", marginTop: "6px" }}>
                    {item.link}
                  </a>
                ) : null}
              </div>
            ))
          ) : null}
        </section>
      ) : null}

      {visible.certifications ? (
        <section style={sectionStyle}>
          <h2 style={headingStyle}>Certifications</h2>
          {certifications && certifications.length > 0 ? (
            certifications.map((item) => (
              <div key={item.id} style={{ marginBottom: "18px" }}>
                <div style={{ fontWeight: 700 }}>{item.name || "Certification"}</div>
                <div style={{ color: "#555", fontSize: "0.95rem", margin: "4px 0" }}>
                  {item.issuer || "Issuer"} • {item.date || "Date"}
                </div>
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noreferrer" style={{ color: "#1a73e8" }}>
                    View credential
                  </a>
                ) : null}
              </div>
            ))
          ) : null}
        </section>
      ) : null}
    </article>
      </div>
    </div>
  );
}

export default Preview;
