import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import Modal from "../components/ui/Modal";
import TransactionForm from "../components/ui/TransactionForm";
import { fmt } from "../utils/helpers";
import { CATEGORY_COLORS } from "../data/transactions";

export default function TransactionsPage() {
  const {
    transactions,
    isAdmin,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useApp();

  
  const [search,  setSearch]  = useState("");
  const [fType,   setFType]   = useState("all");       
  const [fCat,    setFCat]    = useState("all");        
  const [sort,    setSort]    = useState("date_desc"); 
  const [modal,   setModal]   = useState(null);         

  const allCategories = [...new Set(transactions.map((t) => t.category))];


  const filtered = useMemo(() => {
    let list = [...transactions];

   
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

 
    if (fType !== "all") list = list.filter((t) => t.type === fType);

   
    if (fCat !== "all") list = list.filter((t) => t.category === fCat);

    
    const [field, dir] = sort.split("_");
    const mul = dir === "asc" ? 1 : -1;
    list.sort((a, b) => {
      if (field === "date")   return mul * (new Date(a.date) - new Date(b.date));
      if (field === "amount") return mul * (a.amount - b.amount);
      return mul * a.description.localeCompare(b.description);
    });

    return list;
  }, [transactions, search, fType, fCat, sort]);

  
  function handleSave(form) {
    const ok = form.id ? updateTransaction(form) : addTransaction(form);
    if (ok) setModal(null);
  }

  return (
    <div style={styles.page}>

  
      <div style={styles.controls}>
        <input
          placeholder="Search by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...styles.inp, flex: 1, minWidth: 160 }}
        />

        <select value={fType} onChange={(e) => setFType(e.target.value)} style={styles.inp}>
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select value={fCat} onChange={(e) => setFCat(e.target.value)} style={styles.inp}>
          <option value="all">All categories</option>
          {allCategories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)} style={styles.inp}>
          <option value="date_desc">Date ↓</option>
          <option value="date_asc">Date ↑</option>
          <option value="amount_desc">Amount ↓</option>
          <option value="amount_asc">Amount ↑</option>
          <option value="description_asc">Name A–Z</option>
        </select>

        {isAdmin && (
          <button onClick={() => setModal("add")} style={styles.addBtn}>
            + Add
          </button>
        )}
      </div>

    
      <div style={styles.tableCard}>
        {filtered.length === 0 ? (
          <div style={styles.empty}>No transactions found.</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.thead}>
                  {["Date", "Description", "Category", "Type", "Amount", ""].map((h) => (
                    <th
                      key={h}
                      style={{
                        ...styles.th,
                        textAlign: h === "Amount" ? "right" : "left",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filtered.map((tx) => (
                  <tr key={tx.id} style={styles.tr}>
                    
                    <td style={styles.tdMuted}>{tx.date}</td>

                  
                    <td style={styles.tdMain}>{tx.description}</td>

                    
                    <td style={styles.td}>
                      <span
                        style={{
                          padding: "2px 10px",
                          borderRadius: 20,
                          fontSize: 11,
                          background: (CATEGORY_COLORS[tx.category] || "#94a3b8") + "22",
                          color: CATEGORY_COLORS[tx.category] || "#94a3b8",
                        }}
                      >
                        {tx.category}
                      </span>
                    </td>

                
                    <td
                      style={{
                        ...styles.td,
                        fontSize: 12,
                        textTransform: "capitalize",
                        color: tx.type === "income" ? "#22c55e" : "#f87171",
                      }}
                    >
                      {tx.type}
                    </td>

                   
                    <td
                      style={{
                        ...styles.td,
                        textAlign: "right",
                        fontWeight: 600,
                        color: tx.type === "income" ? "#22c55e" : "#f87171",
                      }}
                    >
                      {tx.type === "income" ? "+" : "−"}
                      {fmt(tx.amount)}
                    </td>

                    
                    <td style={styles.td}>
                      {isAdmin && (
                        <div style={{ display: "flex", gap: 8 }}>
                          <button
                            onClick={() => setModal(tx)}
                            style={styles.editBtn}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteTransaction(tx.id)}
                            style={styles.delBtn}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

   
      <p style={styles.count}>
        {filtered.length} transaction{filtered.length !== 1 ? "s" : ""}
      </p>

      {modal === "add" && (
        <Modal title="Add Transaction" onClose={() => setModal(null)}>
          <TransactionForm onSave={handleSave} />
        </Modal>
      )}

    
      {modal && modal !== "add" && (
        <Modal title="Edit Transaction" onClose={() => setModal(null)}>
          <TransactionForm initial={modal} onSave={handleSave} />
        </Modal>
      )}
    </div>
  );
}

const styles = {
  page:      { display: "flex", flexDirection: "column", gap: 14 },
  controls:  { display: "flex", gap: 9, flexWrap: "wrap", alignItems: "center" },
  inp: {
    background: "#232636",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 9,
    padding: "8px 12px",
    color: "#f1f5f9",
    fontSize: 13,
    outline: "none",
  },
  addBtn: {
    padding: "8px 18px",
    borderRadius: 9,
    border: "none",
    background: "#6366f1",
    color: "#fff",
    fontWeight: 600,
    fontSize: 13,
    cursor: "pointer",
  },
  tableCard: {
    background: "#1a1d27",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 14,
    padding: "4px 0",
    overflowX: "auto",
  },
  empty:   { textAlign: "center", padding: 48, color: "#64748b", fontSize: 14 },
  table:   { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  thead:   { borderBottom: "1px solid rgba(255,255,255,0.07)" },
  th:      { padding: "10px 14px", color: "#64748b", fontWeight: 500, whiteSpace: "nowrap" },
  tr:      { borderBottom: "1px solid rgba(255,255,255,0.04)" },
  td:      { padding: "10px 14px" },
  tdMuted: { padding: "10px 14px", color: "#64748b", whiteSpace: "nowrap" },
  tdMain:  { padding: "10px 14px", fontWeight: 500, color: "#f1f5f9" },
  editBtn: { background: "none", border: "none", color: "#818cf8", cursor: "pointer", fontSize: 12 },
  delBtn:  { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: 12 },
  count:   { margin: 0, fontSize: 12, color: "#64748b" },
};
