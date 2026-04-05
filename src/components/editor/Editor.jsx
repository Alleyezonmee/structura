import React, { useEffect, useRef, useState } from "react";
import { getResumeById, updateResume } from "../../store/resumeStore";
import ExperienceSection from "./ExperienceSection";
import EducationSection from "./EducationSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import CertificationsSection from "./CertificationsSection";
import LanguagesSection from "./LanguagesSection";
import AwardsSection from "./AwardsSection";
import CustomSectionsManager from "./CustomSectionsManager";

function Editor({ resumeId }) {
  const [resume, setResume] = useState(null);
  const [saved, setSaved] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const saveTimerRef = useRef(null);

  const steps = [
    { name: "Personal Info", component: null },
    { name: "Experience", component: ExperienceSection },
    { name: "Education", component: EducationSection },
    { name: "Skills", component: SkillsSection },
    { name: "Projects", component: ProjectsSection },
    { name: "Certifications", component: CertificationsSection },
    { name: "Languages", component: LanguagesSection },
    { name: "Awards", component: AwardsSection },
    { name: "Custom Sections", component: CustomSectionsManager },
  ];

  useEffect(() => {
    if (!resumeId) {
      setResume(null);
      return;
    }

    const loadedResume = getResumeById(resumeId);
    setResume(loadedResume);
  }, [resumeId]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  const handleFieldChange = (fieldName, value) => {
    if (!resume) {
      return;
    }

    const updatedPersonalInfo = {
      ...resume.personalInfo,
      [fieldName]: value,
    };

    const updatedResume = {
      ...resume,
      personalInfo: updatedPersonalInfo,
    };

    setResume(updatedResume);
    const result = updateResume(resumeId, { personalInfo: updatedPersonalInfo });

    if (result) {
      setSaved(true);
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }

      saveTimerRef.current = window.setTimeout(() => {
        setSaved(false);
      }, 1200);
    }
  };

  if (!resumeId) {
    return <p>Resume ID is missing. Provide a valid resumeId to load the editor.</p>;
  }

  if (!resume) {
    return <p>Loading resume…</p>;
  }

  const { personalInfo, visibleSections } = resume;
  const summaryVisible = visibleSections?.summary ?? true;

  const handleSummaryToggle = (checked) => {
    const nextVisibleSections = {
      ...visibleSections,
      summary: checked,
    };

    updateResume(resumeId, { visibleSections: nextVisibleSections });
    setResume({ ...resume, visibleSections: nextVisibleSections });
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <section>
      {/* Step Indicator */}
      <div style={{ marginBottom: "24px", textAlign: "center" }}>
        <div style={{ fontSize: "1.1rem", fontWeight: "600", color: "var(--color-text-primary)", marginBottom: "8px" }}>
          Step {currentStep + 1} of {steps.length} — {steps[currentStep].name}
        </div>
        <div style={{ width: "100%", height: "4px", backgroundColor: "var(--color-border)", borderRadius: "2px" }}>
          <div
            style={{
              width: `${((currentStep + 1) / steps.length) * 100}%`,
              height: "100%",
              backgroundColor: "var(--color-accent)",
              borderRadius: "2px",
              transition: "width 0.3s ease",
            }}
          />
        </div>
      </div>

      {/* Step Content */}
      {currentStep === 0 ? (
        <div className="card">
        <h2 className="card-header">Personal Info</h2>
        <label style={{ display: "flex", alignItems: "center", gap: "8px", margin: "12px 0 16px", color: "#555" }}>
          <input
            type="checkbox"
            checked={summaryVisible}
            onChange={(event) => handleSummaryToggle(event.target.checked)}
          />
          Include summary in resume
        </label>
        <form>
          <div style={{ marginBottom: "12px", width: "100%" }}>
            <label style={{
              display: "block",
              fontSize: "0.82rem",
              color: "var(--color-text-secondary)",
              marginBottom: "4px",
              fontWeight: 500,
            }}>
              Full Name
            </label>
            <input
              type="text"
              value={personalInfo.name}
              onChange={(event) => handleFieldChange("name", event.target.value)}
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
              Email
            </label>
            <input
              type="email"
              value={personalInfo.email}
              onChange={(event) => handleFieldChange("email", event.target.value)}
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
              Phone
            </label>
            <input
              type="tel"
              value={personalInfo.phone}
              onChange={(event) => handleFieldChange("phone", event.target.value)}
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
              value={personalInfo.location}
              onChange={(event) => handleFieldChange("location", event.target.value)}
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
              LinkedIn
            </label>
            <input
              type="url"
              value={personalInfo.linkedin}
              onChange={(event) => handleFieldChange("linkedin", event.target.value)}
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
              GitHub
            </label>
            <input
              type="url"
              value={personalInfo.github}
              onChange={(event) => handleFieldChange("github", event.target.value)}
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
              Website
            </label>
            <input
              type="url"
              value={personalInfo.website}
              onChange={(event) => handleFieldChange("website", event.target.value)}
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
              Summary
            </label>
            <textarea
              value={personalInfo.summary}
              onChange={(event) => handleFieldChange("summary", event.target.value)}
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
        </form>
      </div>
      ) : (
        steps[currentStep].component && React.createElement(steps[currentStep].component, { resumeId })
      )}

      {/* Navigation Buttons */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "32px", gap: "16px" }}>
        <button
          type="button"
          className="btn"
          onClick={handlePrevious}
          disabled={currentStep === 0}
          style={{ flex: 1 }}
        >
          Previous
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleNext}
          disabled={currentStep === steps.length - 1}
          style={{ flex: 1 }}
        >
          Next
        </button>
      </div>

      <div aria-live="polite" style={{ marginTop: "0.75rem", fontSize: "0.9rem" }}>
        {saved ? "Saved" : ""}
      </div>
    </section>
  );
}

export default Editor;
