import { useEffect, useState, useRef } from 'react';
import { getAllResumes, createResume, updateResume, deleteResume, importResumeFromJSON } from './store/resumeStore';
import Editor from './components/Editor/Editor';
import Preview from './components/Preview/Preview';

function App() {
  const [activeResumeId, setActiveResumeId] = useState(null);
  const [resumes, setResumes] = useState([]);
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = () => {
    const allResumes = getAllResumes();
    setResumes(allResumes);
    if (allResumes.length > 0 && !activeResumeId) {
      setActiveResumeId(allResumes[0].id);
    } else if (allResumes.length === 0) {
      // Create default resume if none exist
      const newResume = createResume("My Resume");
      setActiveResumeId(newResume.id);
      loadResumes();
    }
  };

  const handleNewResume = () => {
    const name = window.prompt("Enter resume name:");
    if (name && name.trim()) {
      const newResume = createResume(name.trim());
      setActiveResumeId(newResume.id);
      loadResumes();
    }
  };

  const handleSwitchResume = (id) => {
    setActiveResumeId(id);
  };

  const handleRenameResume = (id) => {
    const newName = window.prompt("Enter new resume name:");
    if (newName && newName.trim()) {
      updateResume(id, { name: newName.trim() });
      loadResumes();
    }
  };

  const handleDeleteResume = (id) => {
    if (window.confirm("Are you sure you want to delete this resume?")) {
      deleteResume(id);
      loadResumes();
      if (activeResumeId === id) {
        const remaining = getAllResumes();
        setActiveResumeId(remaining.length > 0 ? remaining[0].id : null);
      }
    }
  };

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      await importResumeFromJSON(file);
      alert("Resume imported successfully");
      loadResumes();
    } catch (error) {
      alert("Invalid resume file");
      console.error("Import failed:", error);
    }

    // Reset the input
    event.target.value = null;
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>
      <header style={{
        height: '56px',
        backgroundColor: 'white',
        borderBottom: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-sm)',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
      }}>
        <h1 style={{
          fontSize: '1.4rem',
          fontWeight: 700,
          color: 'var(--color-accent)',
          margin: 0,
          flexShrink: 0,
        }}>
          Structura
        </h1>
        <div style={{
          flex: 1,
          overflowX: 'auto',
          overflowY: 'hidden',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}>
          {resumes.map((resume) => (
            <div
              key={resume.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: activeResumeId === resume.id ? 'var(--color-accent)' : 'white',
                color: activeResumeId === resume.id ? 'white' : 'var(--color-text-primary)',
                border: `1px solid ${activeResumeId === resume.id ? 'transparent' : 'var(--color-accent)'}`,
                borderRadius: 'var(--radius-lg)',
                padding: '8px 12px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
              onClick={() => handleSwitchResume(resume.id)}
            >
              <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{resume.name}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRenameResume(resume.id);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'inherit',
                  cursor: 'pointer',
                  padding: '2px',
                  fontSize: '0.8rem',
                  opacity: 0.7,
                }}
                title="Rename"
              >
                ✏️
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteResume(resume.id);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-danger)',
                  cursor: 'pointer',
                  padding: '2px',
                  fontSize: '0.9rem',
                  fontWeight: 'bold',
                }}
                title="Delete"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
          <button
            type="button"
            onClick={handleImportClick}
            style={{
              backgroundColor: 'transparent',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-primary)',
              borderRadius: 'var(--radius-sm)',
              padding: '6px 12px',
              fontSize: '0.85rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            Import
          </button>
          <button
            type="button"
            onClick={handleNewResume}
            style={{
              backgroundColor: 'var(--color-accent)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              padding: '6px 12px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            + New Resume
          </button>
        </div>
      </header>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
      <div style={{ paddingTop: '56px', height: '100vh' }}>
        {activeResumeId ? (
          <div style={{
            display: 'flex',
            gap: '24px',
            alignItems: 'flex-start',
            height: '100%',
            padding: '24px',
          }}>
            <div
              className="editor-panel"
              style={{
                flex: '1 1 50%',
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                boxShadow: 'var(--shadow-sm)',
                overflowY: 'auto',
                height: '100%',
              }}
            >
              <Editor resumeId={activeResumeId} />
            </div>
            <div
              className="preview-panel"
              style={{
                flex: '1 1 50%',
                backgroundColor: 'var(--color-bg)',
                overflowY: 'auto',
                height: '100%',
              }}
            >
              <Preview resumeId={activeResumeId} />
            </div>
          </div>
        ) : (
          <div style={{ padding: '24px', textAlign: 'center', color: 'var(--color-text-secondary)' }}>
            Create a new resume to get started.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;