import { getAllResumes } from './store/resumeStore';
import Editor from './components/Editor/Editor';
import Preview from './components/Preview/Preview';

function App() {
  const storedResumes = getAllResumes();
  const TEST_RESUME_ID = storedResumes[0]?.id;

  return (
    <div style={{ padding: '24px', minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
      <h1 style={{ marginBottom: '24px' }}>Structura</h1>
      {TEST_RESUME_ID ? (
        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
          <div className="editor-panel" style={{ flex: '1 1 420px', minWidth: '320px' }}>
            <Editor resumeId={TEST_RESUME_ID} />
          </div>
          <div className="preview-panel" style={{ flex: '1 1 520px', minWidth: '360px' }}>
            <Preview resumeId={TEST_RESUME_ID} />
          </div>
        </div>
      ) : (
        <p>No resume found in localStorage yet. Please create a resume first, then refresh.</p>
      )}
    </div>
  );
}

export default App;