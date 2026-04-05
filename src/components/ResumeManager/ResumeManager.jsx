import { useEffect, useState } from "react";
import { getAllResumes, createResume, updateResume, deleteResume } from "../../store/resumeStore";

function ResumeManager({ activeResumeId, setActiveResumeId }) {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = () => {
    const allResumes = getAllResumes();
    setResumes(allResumes);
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

  return (
    <div style={{
      backgroundColor: 'var(--color-accent-light)',
      borderRadius: 'var(--radius-md)',
      padding: '16px',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      overflowX: 'auto',
    }}>
      <div style={{ display: 'flex', gap: '8px', flex: 1 }}>
        {resumes.map((resume) => (
          <div
            key={resume.id}
            style={{
              position: 'relative',
              backgroundColor: activeResumeId === resume.id ? 'var(--color-accent)' : 'var(--color-surface)',
              color: activeResumeId === resume.id ? 'white' : 'var(--color-text-primary)',
              border: `1px solid ${activeResumeId === resume.id ? 'transparent' : 'var(--color-border)'}`,
              borderRadius: 'var(--radius-lg)',
              padding: '8px 16px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap',
            }}
            onClick={() => handleSwitchResume(resume.id)}
            onMouseEnter={(e) => {
              if (activeResumeId !== resume.id) {
                e.target.style.borderColor = 'var(--color-accent)';
              }
            }}
            onMouseLeave={(e) => {
              if (activeResumeId !== resume.id) {
                e.target.style.borderColor = 'var(--color-border)';
              }
            }}
          >
            <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{resume.name}</div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>
              {new Date(resume.createdAt).toLocaleDateString()}
            </div>
            <div style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              display: 'flex',
              gap: '4px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => handleRenameResume(resume.id)}
              style={{
                padding: '2px 6px',
                fontSize: '0.7rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--color-accent)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
              }}
              title="Rename"
            >
              Rename
            </button>
            <button
              type="button"
              onClick={() => handleDeleteResume(resume.id)}
              style={{
                padding: '2px 6px',
                fontSize: '0.7rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--color-danger)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
              }}
              title="Delete"
            >
              Delete
            </button>
          </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={handleNewResume}
        style={{
          backgroundColor: 'var(--color-accent)',
          color: 'white',
          borderRadius: 'var(--radius-sm)',
          padding: '8px 16px',
          fontWeight: 600,
          whiteSpace: 'nowrap',
        }}
      >
        New Resume
      </button>
    </div>
  );
}

export default ResumeManager;