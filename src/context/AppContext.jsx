import { createContext, useContext, useState, useMemo } from "react";
import { INITIAL_TRANSACTIONS } from "../data/transactions";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [role, setRole] = useState("viewer");

  const income = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "income")
        .reduce((s, t) => s + t.amount, 0),
    [transactions],
  );

  const expenses = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "expense")
        .reduce((s, t) => s + t.amount, 0),
    [transactions],
  );

  const balance = income - expenses;

  function addTransaction(form) {
    const amt = parseFloat(form.amount);
    if (!form.date || !form.description || isNaN(amt)) return false;
    setTransactions((prev) => [
      ...prev,
      { ...form, id: Date.now(), amount: amt },
    ]);
    return true;
  }

  function updateTransaction(form) {
    const amt = parseFloat(form.amount);
    if (!form.date || !form.description || isNaN(amt)) return false;
    setTransactions((prev) =>
      prev.map((t) => (t.id === form.id ? { ...form, amount: amt } : t)),
    );
    return true;
  }

  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <AppContext.Provider
      value={{
        transactions,
        role,

        income,
        expenses,
        balance,
        isAdmin: role === "admin",

        setRole,
        addTransaction,
        updateTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
