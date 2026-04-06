import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Header from "./components/ui/Header";
import OverviewPage from "./pages/OverviewPage";
import TransactionsPage from "./pages/TransactionsPage";
import InsightsPage from "./pages/InsightsPage";

const PAGES = {
  overview: <OverviewPage />,
  transactions: <TransactionsPage />,
  insights: <InsightsPage />,
};

function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div style={styles.app}>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main style={styles.main}>{PAGES[activeTab]}</main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    background: "#0f1117",
    color: "#f1f5f9",
    fontFamily: "'DM Sans', system-ui, sans-serif",
  },
  main: {
    maxWidth: 1080,
    margin: "0 auto",
    padding: "28px 20px",
  },
};
