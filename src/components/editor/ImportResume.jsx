import { useRef } from "react";
import { importResumeFromJSON } from "../../store/resumeStore";

function ImportResume() {
  const fileInputRef = useRef(null);

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      await importResumeFromJSON(file);
      alert("Resume imported successfully");
      window.location.reload(); // Reload to show the new resume
    } catch (error) {
      alert("Invalid resume file");
      console.error("Import failed:", error);
    }

    // Reset the input
    event.target.value = null;
  };

  return (
    <div style={{ marginBottom: "16px" }}>
      <button
        type="button"
        className="btn"
        onClick={handleImportClick}
      >
        Import Resume from JSON
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </div>
  );
}

export default ImportResume;