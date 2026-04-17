import { useState } from "react";
import { API_BASE } from "./config";
import ShiftResults from "./components/ShiftResults";
import AdminPanel from "./components/AdminPanel";
import "./index.css"; // Make sure to import your CSS!

export default function ShiftApp() {
  const [name, setName] = useState("");
  const [shifts, setShifts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [activeFile, setActiveFile] = useState(0);

  const fetchShifts = async () => {
    if (!name.trim()) return;
    setLoading(true);
    setError(null);
    setShifts(null);
    setActiveFile(0);
    try {
      const res = await fetch(`${API_BASE}/shifts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "שגיאה לא ידועה");
      setShifts(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadIcs = async () => {
    setDownloading(true);
    try {
      const res = await fetch(`${API_BASE}/shifts/download`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, file_index: activeFile }),
      });
      if (!res.ok) throw new Error("שגיאה בהורדת הקובץ");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "shifts.ics";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      setError(e.message);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="app-container" dir="rtl">
      <header style={{ marginBottom: "2.5rem", textAlign: "center" }}>
        <h1 className="page-title">משמרות שלי</h1>
        <p className="page-subtitle">הכנס את שמך כפי שמופיע בקובץ האקסל</p>
      </header>

      <div className="search-bar">
        <input
          type="text"
          className="input-field"
          placeholder="שם מלא (לדוגמה: אדיר דהרי)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchShifts()}
        />
        <button
          className="btn-primary"
          onClick={fetchShifts}
          disabled={loading || !name.trim()}
        >
          {loading ? "טוען..." : "חפש משמרות"}
        </button>
      </div>

      {error && (
        <div
          className="admin-card"
          style={{ textAlign: "center", borderColor: "var(--danger)" }}
        >
          <div style={{ fontSize: 40, marginBottom: "1rem" }}>🔍</div>
          <h3 style={{ margin: "0 0 0.5rem 0", color: "var(--danger-text)" }}>
            העובד לא נמצא
          </h3>
          <p className="page-subtitle">{error}</p>
        </div>
      )}

      <ShiftResults
        shifts={shifts}
        activeFile={activeFile}
        setActiveFile={setActiveFile}
        downloadIcs={downloadIcs}
        downloading={downloading}
      />

      <AdminPanel />
    </div>
  );
}
