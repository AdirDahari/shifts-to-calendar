import { useState } from "react";
import { API_BASE } from "../config";

export default function AdminPanel() {
  const [showAdminPrompt, setShowAdminPrompt] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState(null);
  const [adminFiles, setAdminFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(null);

  const openAdmin = async () => {
    setAdminError(null);
    try {
      const res = await fetch(`${API_BASE}/admin/files`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${adminPassword}`,
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "שגיאה");
      setAdminFiles(data.files);
      setShowAdminPrompt(false);
      setShowAdminPanel(true);
    } catch (e) {
      setAdminError(e.message);
    }
  };

  const deleteFile = async (index) => {
    setDeleting(index);
    try {
      const res = await fetch(`${API_BASE}/admin/file/${index}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${adminPassword}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "שגיאה");

      setAdminFiles(data.files);
    } catch (e) {
      setAdminError(e.message);
    } finally {
      setDeleting(null);
    }
  };

  const uploadFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setAdminError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(`${API_BASE}/admin/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${adminPassword}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "שגיאה");

      setAdminFiles(data.files);
    } catch (e) {
      setAdminError(e.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <>
      <div style={{ textAlign: "center", marginTop: "4rem" }}>
        <button
          onClick={() => {
            setShowAdminPrompt(true);
            setAdminError(null);
            setAdminPassword("");
          }}
          style={{
            background: "none",
            border: "none",
            color: "var(--text-muted)",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          כניסת מנהל
        </button>
      </div>

      {showAdminPrompt && (
        <div className="admin-card">
          <h3 style={{ margin: "0 0 1rem 0" }}>הכנס סיסמת מנהל</h3>
          <div className="search-bar" style={{ marginBottom: 0 }}>
            <input
              type="password"
              className="input-field"
              placeholder="סיסמה..."
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && openAdmin()}
            />
            <button
              className="btn-primary"
              onClick={openAdmin}
              disabled={!adminPassword.trim()}
            >
              כניסה
            </button>
            <button
              className="btn-secondary"
              onClick={() => setShowAdminPrompt(false)}
              style={{
                background: "transparent",
                color: "var(--text-muted)",
                border: "1px solid var(--border)",
              }}
            >
              ביטול
            </button>
          </div>
          {adminError && (
            <p
              style={{
                color: "var(--danger)",
                fontSize: "0.875rem",
                marginTop: "0.5rem",
              }}
            >
              {adminError}
            </p>
          )}
        </div>
      )}

      {showAdminPanel && (
        <div className="admin-card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "1.5rem",
            }}
          >
            <h3 style={{ margin: 0 }}>ניהול קבצי משמרות</h3>
            <button
              onClick={() => setShowAdminPanel(false)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--text-muted)",
              }}
            >
              סגור ✕
            </button>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
              marginBottom: "2rem",
            }}
          >
            {adminFiles.length === 0 ? (
              <p className="page-subtitle">אין קבצים כרגע במערכת.</p>
            ) : (
              adminFiles.map((file, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "1rem",
                    background: "var(--bg-main)",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div>
                    <strong
                      style={{ display: "block", marginBottom: "0.25rem" }}
                    >
                      {file.index === 0 ? "שבוע נוכחי" : "שבוע הבא"}
                    </strong>
                    <span
                      className="page-subtitle"
                      style={{ fontSize: "0.8rem" }}
                    >
                      {file.name}
                    </span>
                  </div>
                  <button
                    onClick={() => deleteFile(file.index)}
                    disabled={deleting === file.index}
                    style={{
                      background: "var(--danger-bg)",
                      color: "var(--danger-text)",
                      border: "none",
                      padding: "0.5rem 1rem",
                      borderRadius: "var(--radius-sm)",
                      cursor: "pointer",
                      fontWeight: 500,
                    }}
                  >
                    {deleting === file.index ? "מוחק..." : "הסר קובץ"}
                  </button>
                </div>
              ))
            )}
          </div>

          {adminFiles.length < 2 && (
            <div
              style={{
                paddingTop: "1rem",
                borderTop: "1px solid var(--border)",
              }}
            >
              <p className="page-subtitle" style={{ marginBottom: "0.75rem" }}>
                {adminFiles.length === 0
                  ? "העלה קובץ עבור שבוע נוכחי"
                  : "העלה קובץ עבור שבוע הבא"}
              </p>
              <label
                className="btn-secondary"
                style={{
                  display: "inline-block",
                  cursor: uploading ? "not-allowed" : "pointer",
                }}
              >
                {uploading ? "מעלה קובץ..." : "📁 בחר קובץ Excel"}
                <input
                  type="file"
                  accept=".xlsx"
                  onChange={uploadFile}
                  disabled={uploading}
                  style={{ display: "none" }}
                />
              </label>
            </div>
          )}
        </div>
      )}
    </>
  );
}
