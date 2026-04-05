const STORAGE_KEY = "structura_resumes";

const DEFAULT_VISIBLE_SECTIONS = {
  summary: true,
  experience: true,
  education: true,
  skills: true,
  projects: true,
  certifications: true,
  languages: true,
  awards: true,
  customSections: true,
};

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getStoredResumes() {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error("Failed to parse resumes from localStorage:", error);
    return [];
  }
}

function ensureVisibleSections(visibleSections) {
  return {
    ...DEFAULT_VISIBLE_SECTIONS,
    ...visibleSections,
  };
}

function normalizeResume(resume) {
  if (!resume) {
    return null;
  }

  return {
    ...resume,
    experience: resume.experience || [],
    education: resume.education || [],
    skills: resume.skills || [],
    projects: resume.projects || [],
    certifications: resume.certifications || [],
    languages: resume.languages || [],
    awards: resume.awards || [],
    customSections: (resume.customSections || []).map((section) => ({
      id: section.id || generateId(),
      title: section.title || "",
      visible: section.visible !== false,
      entries: (section.entries || []).map((entry) => ({
        id: entry.id || generateId(),
        entryTitle: entry.entryTitle || "",
        description: entry.description || "",
      })),
    })),
    visibleSections: ensureVisibleSections(resume.visibleSections),
  };
}

function saveResumes(resumes) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
}

function createEmptyResume(name) {
  const timestamp = new Date().toISOString();

  return {
    id: generateId(),
    name: name || "Untitled Resume",
    createdAt: timestamp,
    updatedAt: timestamp,
    personalInfo: {
      name: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
      website: "",
      summary: "",
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    awards: [],
    customSections: [],
    visibleSections: { ...DEFAULT_VISIBLE_SECTIONS },
  };
}

export function getAllResumes() {
  return getStoredResumes().map(normalizeResume);
}

export function getResumeById(id) {
  if (!id) {
    return null;
  }

  const storedResume = getStoredResumes().find((resume) => resume.id === id) || null;
  return normalizeResume(storedResume);
}

export function createResume(name) {
  const resumes = getStoredResumes();
  const newResume = createEmptyResume(name);

  resumes.unshift(newResume);
  saveResumes(resumes);

  return newResume;
}

export function updateResume(id, updatedData) {
  if (!id || !updatedData || typeof updatedData !== "object") {
    return null;
  }

  const resumes = getStoredResumes();
  const index = resumes.findIndex((resume) => resume.id === id);

  if (index === -1) {
    return null;
  }

  const existingResume = resumes[index];
  const mergedResume = {
    ...existingResume,
    ...updatedData,
    updatedAt: new Date().toISOString(),
  };

  resumes[index] = mergedResume;
  saveResumes(resumes);

  return mergedResume;
}

export function deleteResume(id) {
  if (!id) {
    return false;
  }

  const resumes = getStoredResumes();
  const filtered = resumes.filter((resume) => resume.id !== id);

  if (filtered.length === resumes.length) {
    return false;
  }

  saveResumes(filtered);
  return true;
}

export function exportResumeAsJSON(id) {
  const resume = getResumeById(id);
  if (!resume) {
    return false;
  }

  const fileName = `${resume.name.replace(/[^a-zA-Z0-9-_ ]/g, "").trim() || "resume"}.json`;
  const blob = new Blob([JSON.stringify(resume, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);

  return true;
}

export function importResumeFromJSON(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("No file provided for import."));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);

        if (!imported || typeof imported !== "object") {
          throw new Error("Invalid resume file format.");
        }

        const importedResume = {
          ...createEmptyResume(imported.name || "Imported Resume"),
          ...imported,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        const resumes = getStoredResumes();
        resumes.unshift(importedResume);
        saveResumes(resumes);

        resolve(importedResume);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error("Failed to read the JSON file."));
    };

    reader.readAsText(file);
  });
}
