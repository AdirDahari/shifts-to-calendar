import ShiftCard from "./ShiftCard";

export default function ShiftResults({
  shifts,
  activeFile,
  setActiveFile,
  downloadIcs,
  downloading,
}) {
  const currentFile = shifts?.files?.[activeFile];

  if (!shifts) return null;

  return (
    <div>
      {shifts.files.length > 1 && (
        <div className="tabs-container">
          {shifts.files.map((file, i) => (
            <button
              key={i}
              onClick={() => setActiveFile(i)}
              className={`tab-btn ${activeFile === i ? "active" : ""}`}
            >
              {file.file_title}
            </button>
          ))}
        </div>
      )}

      {currentFile?.shifts.length === 0 ? (
        <div className="admin-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: "1rem" }}>📭</div>
          <h3 style={{ margin: "0 0 0.5rem 0" }}>לא נמצאו משמרות</h3>
          <p className="page-subtitle">
            לא נמצאו משמרות עבור {shifts.worker} בקובץ זה
          </p>
        </div>
      ) : (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <div>
              <h2 style={{ fontSize: "1.1rem", margin: "0 0 0.25rem 0" }}>
                {currentFile?.file_title}
              </h2>
              <span className="page-subtitle">
                נמצאו {currentFile?.shifts.length} משמרות
              </span>
            </div>
            <button
              className="btn-secondary"
              onClick={downloadIcs}
              disabled={downloading}
            >
              {downloading ? "מוריד..." : "📅 הוסף ליומן"}
            </button>
          </div>

          <div className="shift-grid">
            {currentFile?.shifts.map((shift, i) => (
              <ShiftCard key={i} shift={shift} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
