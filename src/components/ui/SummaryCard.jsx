import { fmt } from "../../utils/helpers";

export default function SummaryCard({ label, value, color, icon }) {
  return (
    <div style={styles.card}>
      <div style={styles.top}>
        <span style={styles.label}>{label}</span>
        <span style={styles.icon}>{icon}</span>
      </div>
      <div style={{ ...styles.value, color }}>{fmt(value)}</div>
    </div>
  );
}

const styles = {
  card: {
    background: "#1a1d27",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 14,
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  top: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: 500,
  },
  icon: {
    fontSize: 22,
  },
  value: {
    fontSize: 26,
    fontWeight: 700,
    letterSpacing: "-0.5px",
  },
};
