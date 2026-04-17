import { formatDate, formatHours } from "../utils/formatters";

export default function ShiftCard({ shift }) {
  return (
    <div className="shift-card">
      <div className="status-dot" />

      <div style={{ flex: 1 }}>
        <div
          style={{
            fontWeight: 600,
            fontSize: "1.05rem",
            marginBottom: "0.25rem",
          }}
        >
          {shift.title}
        </div>
        <div className="page-subtitle" style={{ fontSize: "0.85rem" }}>
          {formatDate(shift.date)}
        </div>
      </div>

      <div
        style={{
          background: "var(--primary-light)",
          color: "var(--primary-text)",
          padding: "0.4rem 0.8rem",
          borderRadius: "99px",
          fontSize: "0.9rem",
          fontWeight: 600,
          whiteSpace: "nowrap",
        }}
      >
        {formatHours(shift.start, shift.end)}
      </div>
    </div>
  );
}
