import { useEffect, useRef, useState } from "react";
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
  const saveTimerRef = useRef(null);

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

  return (
    <section>
      <h2>Personal Info</h2>
      <label style={{ display: "flex", alignItems: "center", gap: "8px", margin: "12px 0 16px", color: "#555" }}>
        <input
          type="checkbox"
          checked={summaryVisible}
          onChange={(event) => handleSummaryToggle(event.target.checked)}
        />
        Include summary in resume
      </label>
      <form>
        <label>
          Full Name
          <input
            type="text"
            value={personalInfo.name}
            onChange={(event) => handleFieldChange("name", event.target.value)}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={personalInfo.email}
            onChange={(event) => handleFieldChange("email", event.target.value)}
          />
        </label>

        <label>
          Phone
          <input
            type="tel"
            value={personalInfo.phone}
            onChange={(event) => handleFieldChange("phone", event.target.value)}
          />
        </label>

        <label>
          Location
          <input
            type="text"
            value={personalInfo.location}
            onChange={(event) => handleFieldChange("location", event.target.value)}
          />
        </label>

        <label>
          LinkedIn
          <input
            type="url"
            value={personalInfo.linkedin}
            onChange={(event) => handleFieldChange("linkedin", event.target.value)}
          />
        </label>

        <label>
          GitHub
          <input
            type="url"
            value={personalInfo.github}
            onChange={(event) => handleFieldChange("github", event.target.value)}
          />
        </label>

        <label>
          Website
          <input
            type="url"
            value={personalInfo.website}
            onChange={(event) => handleFieldChange("website", event.target.value)}
          />
        </label>

        <label>
          Summary
          <textarea
            rows="4"
            value={personalInfo.summary}
            onChange={(event) => handleFieldChange("summary", event.target.value)}
          />
        </label>
      </form>

      <ExperienceSection resumeId={resumeId} />
      <EducationSection resumeId={resumeId} />
      <SkillsSection resumeId={resumeId} />
      <ProjectsSection resumeId={resumeId} />
      <CertificationsSection resumeId={resumeId} />
      <LanguagesSection resumeId={resumeId} />
      <AwardsSection resumeId={resumeId} />
      <CustomSectionsManager resumeId={resumeId} />

      <div aria-live="polite" style={{ marginTop: "0.75rem", fontSize: "0.9rem" }}>
        {saved ? "Saved" : ""}
      </div>
    </section>
  );
}

export default Editor;
