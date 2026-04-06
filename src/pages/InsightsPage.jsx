import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { fmt, groupByMonth, groupByCategory } from "../utils/helpers";
import { CATEGORY_COLORS } from "../data/transactions";

function InsightCard({ label, accentColor, children }) {
  return (
    <div
      style={{
        background: "#1a1d27",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 14,
        padding: 20,
        borderLeft: `4px solid ${accentColor}`,
      }}
    >
      <p
        style={{
          margin: "0 0 8px",
          fontSize: 12,
          color: "#64748b",
          fontWeight: 500,
        }}
      >
        {label}
      </p>
      {children}
    </div>
  );
}

export default function InsightsPage() {
  const { transactions, income, expenses, balance } = useApp();

  const monthlyData = useMemo(
    () => groupByMonth(transactions).slice(-6),
    [transactions],
  );
  const catBreakdown = useMemo(
    () => groupByCategory(transactions),
    [transactions],
  );

  const topCat = catBreakdown[0];
  const juneData = monthlyData.find(([k]) => k.includes("Jun"));
  const mayData = monthlyData.find(([k]) => k.includes("May"));
  const expCount = transactions.filter((t) => t.type === "expense").length;

  return (
    <div style={styles.page}>
      <div style={styles.kpiGrid}>
        <InsightCard
          label="Highest spending category"
          accentColor={CATEGORY_COLORS[topCat?.[0]] || "#6366f1"}
        >
          {topCat ? (
            <>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 19,
                  color: CATEGORY_COLORS[topCat[0]],
                }}
              >
                {topCat[0]}
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  marginTop: 4,
                  color: "#f1f5f9",
                }}
              >
                {fmt(topCat[1])}
              </div>
              <p style={styles.sub}>
                {expenses ? ((topCat[1] / expenses) * 100).toFixed(1) : 0}% of
                total expenses
              </p>
            </>
          ) : (
            <p style={styles.sub}>No expense data yet.</p>
          )}
        </InsightCard>

        <InsightCard label="Monthly comparison" accentColor="#6366f1">
          {juneData && mayData ? (
            (() => {
              const junExp = juneData[1].expense;
              const mayExp = mayData[1].expense;
              const diff = junExp - mayExp;
              const pct = mayExp ? ((diff / mayExp) * 100).toFixed(1) : "N/A";
              return (
                <>
                  <div style={{ display: "flex", gap: 20, marginBottom: 10 }}>
                    {[
                      [juneData[0], junExp],
                      [mayData[0], mayExp],
                    ].map(([lbl, val]) => (
                      <div key={lbl}>
                        <p style={styles.sub}>{lbl} expenses</p>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: 16,
                            color: "#f1f5f9",
                          }}
                        >
                          {fmt(val)}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: diff > 0 ? "#f87171" : "#22c55e",
                    }}
                  >
                    {diff > 0 ? "▲" : "▼"} {Math.abs(pct)}%{" "}
                    {diff > 0 ? "more" : "less"} spending vs last month
                  </div>
                </>
              );
            })()
          ) : (
            <p style={styles.sub}>Need at least 2 months of data.</p>
          )}
        </InsightCard>

        <InsightCard label="Savings rate" accentColor="#22c55e">
          <div style={{ fontSize: 30, fontWeight: 700, color: "#22c55e" }}>
            {income ? ((balance / income) * 100).toFixed(1) : 0}%
          </div>
          <p style={styles.sub}>
            {fmt(balance)} saved out of {fmt(income)} earned
          </p>
        </InsightCard>

        <InsightCard label="Avg expense per transaction" accentColor="#f59e0b">
          <div style={{ fontSize: 26, fontWeight: 700, color: "#f1f5f9" }}>
            {fmt(Math.round(expenses / (expCount || 1)))}
          </div>
          <p style={styles.sub}>across {expCount} expense transactions</p>
        </InsightCard>
      </div>

      <div style={styles.card}>
        <h3 style={styles.sectionTitle}>Expense breakdown by category</h3>

        {catBreakdown.length === 0 ? (
          <p style={{ ...styles.sub, textAlign: "center", padding: 24 }}>
            No expenses recorded yet.
          </p>
        ) : (
          catBreakdown.map(([cat, val]) => (
            <div key={cat} style={{ marginBottom: 14 }}>
              <div style={styles.barRow}>
                <span style={{ fontSize: 13, color: "#f1f5f9" }}>{cat}</span>
                <span
                  style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9" }}
                >
                  {fmt(val)}
                </span>
              </div>

              <div style={styles.track}>
                <div
                  style={{
                    ...styles.fill,
                    width: `${(val / catBreakdown[0][1]) * 100}%`,
                    background: CATEGORY_COLORS[cat] || "#94a3b8",
                  }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { display: "flex", flexDirection: "column", gap: 16 },
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: 14,
  },
  card: {
    background: "#1a1d27",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 14,
    padding: 20,
  },
  sectionTitle: {
    margin: "0 0 16px",
    fontWeight: 600,
    fontSize: 15,
    color: "#f1f5f9",
  },
  sub: { margin: "4px 0 0", fontSize: 12, color: "#64748b" },
  barRow: { display: "flex", justifyContent: "space-between", marginBottom: 6 },
  track: {
    height: 6,
    background: "#232636",
    borderRadius: 4,
    overflow: "hidden",
  },
  fill: { height: "100%", borderRadius: 4, transition: "width 0.7s ease" },
};
