import { useState } from "react";
import { EXPENSE_CATEGORIES } from "../../data/transactions";

export default function TransactionForm({ initial, onSave }) {
  const [form, setForm] = useState(
    initial || {
      date: "",
      description: "",
      category: "Food",
      type: "expense",
      amount: "",
    },
  );

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const textFields = [
    { label: "Date", key: "date", type: "date" },
    { label: "Description", key: "description", type: "text" },
    { label: "Amount (₹)", key: "amount", type: "number" },
  ];

  const categories = form.type === "income" ? ["Income"] : EXPENSE_CATEGORIES;

  return (
    <div style={styles.wrap}>
      {textFields.map(({ label, key, type }) => (
        <div key={key}>
          <label style={styles.label}>{label}</label>
          <input
            type={type}
            value={form[key]}
            onChange={(e) => set(key, e.target.value)}
            style={styles.input}
          />
        </div>
      ))}

      <div>
        <label style={styles.label}>Type</label>
        <div style={{ display: "flex", gap: 8 }}>
          {["income", "expense"].map((t) => (
            <button
              key={t}
              onClick={() => {
                set("type", t);
                set("category", t === "income" ? "Income" : "Food");
              }}
              style={styles.typeBtn(form.type === t, t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label style={styles.label}>Category</label>
        <select
          value={form.category}
          onChange={(e) => set("category", e.target.value)}
          style={styles.input}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <button onClick={() => onSave(form)} style={styles.saveBtn}>
        Save Transaction
      </button>
    </div>
  );
}

const styles = {
  wrap: { display: "flex", flexDirection: "column", gap: 14 },
  label: {
    fontSize: 12,
    color: "#64748b",
    display: "block",
    marginBottom: 5,
    fontWeight: 500,
  },
  input: {
    width: "100%",
    background: "#232636",
    border: "1px solid rgba(255,255,255,0.09)",
    borderRadius: 8,
    padding: "9px 12px",
    color: "#f1f5f9",
    fontSize: 14,
    boxSizing: "border-box",
    outline: "none",
  },
  typeBtn: (active, t) => ({
    flex: 1,
    padding: "9px",
    borderRadius: 8,
    border: "1px solid",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: active ? 600 : 400,
    transition: "all 0.2s",
    borderColor: active
      ? t === "income"
        ? "#22c55e"
        : "#f87171"
      : "rgba(255,255,255,0.09)",
    background: active
      ? t === "income"
        ? "rgba(34,197,94,0.15)"
        : "rgba(248,113,113,0.15)"
      : "#232636",
    color: active ? (t === "income" ? "#22c55e" : "#f87171") : "#64748b",
  }),
  saveBtn: {
    marginTop: 4,
    padding: "12px",
    borderRadius: 10,
    border: "none",
    background: "#6366f1",
    color: "#fff",
    fontWeight: 600,
    fontSize: 15,
    cursor: "pointer",
    transition: "opacity 0.2s",
  },
};
