import { fmt } from "../../utils/helpers";


export default function BarChart({ data = [], height = 120 }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const barAreaHeight = height - 22; 

  if (data.length === 0) {
    return (
      <div style={{ height, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", fontSize: 13 }}>
        No data available
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height, paddingTop: 8 }}>
      {data.map((d, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
          }}
        >
        
          <div
            title={`${d.label || ""}: ${fmt(d.value)}`}
            style={{
              width: "100%",
              background: d.color || "#6366f1",
              opacity: 0.85,
              height: Math.max(4, (d.value / max) * barAreaHeight),
              borderRadius: "4px 4px 0 0",
              transition: "height 0.5s ease",
              cursor: "default",
            }}
          />
         
          <span
            style={{
              fontSize: 9,
              color: "#64748b",
              whiteSpace: "nowrap",
              overflow: "hidden",
              maxWidth: "100%",
              textAlign: "center",
            }}
          >
            {d.label}
          </span>
        </div>
      ))}
    </div>
  );
}
