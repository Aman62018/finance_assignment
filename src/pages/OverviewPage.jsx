import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import SummaryCard from "../components/ui/SummaryCard";
import BarChart from "../components/charts/BarChart";
import DonutChart from "../components/charts/DonutChart";
import { fmt, groupByMonth, groupByCategory } from "../utils/helpers";
import { CATEGORY_COLORS } from "../data/transactions";

export default function OverviewPage() {
  const { transactions, income, expenses, balance } = useApp();

  const monthlyData = useMemo(
    () => groupByMonth(transactions).slice(-6),
    [transactions],
  );

  const catBreakdown = useMemo(
    () => groupByCategory(transactions),
    [transactions],
  );

  const summaryCards = [
    {
      label: "Total Balance",
      value: balance,
      color: balance >= 0 ? "#22c55e" : "#f87171",
      icon: "💰",
    },
    { label: "Total Income", value: income, color: "#22c55e", icon: "📈" },
    { label: "Total Expenses", value: expenses, color: "#f87171", icon: "📉" },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.cardsGrid}>
        {summaryCards.map((c) => (
          <SummaryCard key={c.label} {...c} />
        ))}
      </div>

      <div style={styles.chartsGrid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Monthly Overview</h3>
          <p style={styles.cardSub}>
            Income vs Expenses — last {monthlyData.length} months
          </p>
          <BarChart
            height={130}
            data={monthlyData.flatMap(([label, v]) => [
              { label, value: v.income, color: "#22c55e" },
              { label: "", value: v.expense, color: "#f87171" },
            ])}
          />

          <div style={styles.legend}>
            {[
              ["#22c55e", "Income"],
              ["#f87171", "Expenses"],
            ].map(([color, name]) => (
              <div key={name} style={styles.legendItem}>
                <div style={{ ...styles.legendDot, background: color }} />
                <span style={styles.legendText}>{name}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Spending Breakdown</h3>
          <p style={styles.cardSub}>By category</p>

          {catBreakdown.length === 0 ? (
            <div style={styles.empty}>No expenses recorded yet.</div>
          ) : (
            <div style={styles.donutRow}>
              <DonutChart
                size={130}
                slices={catBreakdown.map(([label, value]) => ({
                  label,
                  value,
                  color: CATEGORY_COLORS[label] || "#94a3b8",
                }))}
              />

              <div style={styles.catList}>
                {catBreakdown.slice(0, 6).map(([cat, val]) => (
                  <div key={cat} style={styles.catRow}>
                    <div
                      style={{
                        ...styles.catDot,
                        background: CATEGORY_COLORS[cat] || "#94a3b8",
                      }}
                    />
                    <span style={styles.catName}>{cat}</span>
                    <span style={styles.catVal}>{fmt(val)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const card = {
  background: "#1a1d27",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: 14,
  padding: 20,
};

const styles = {
  page: { display: "flex", flexDirection: "column", gap: 18 },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: 14,
  },
  chartsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 },
  card,
  cardTitle: {
    margin: "0 0 4px",
    fontWeight: 600,
    fontSize: 15,
    color: "#f1f5f9",
  },
  cardSub: { margin: "0 0 14px", fontSize: 12, color: "#64748b" },
  empty: { textAlign: "center", padding: 32, color: "#64748b", fontSize: 13 },
  legend: { display: "flex", gap: 16, marginTop: 10 },
  legendItem: { display: "flex", alignItems: "center", gap: 5 },
  legendDot: { width: 9, height: 9, borderRadius: 2 },
  legendText: { fontSize: 11, color: "#64748b" },
  donutRow: { display: "flex", gap: 16, alignItems: "center" },
  catList: { display: "flex", flexDirection: "column", gap: 7, flex: 1 },
  catRow: { display: "flex", alignItems: "center", gap: 8 },
  catDot: { width: 7, height: 7, borderRadius: "50%", flexShrink: 0 },
  catName: {
    fontSize: 11,
    color: "#64748b",
    flex: 1,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  catVal: { fontSize: 11, fontWeight: 600, color: "#f1f5f9" },
};
