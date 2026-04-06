import { useApp } from "../../context/AppContext";

const TABS = ["overview", "transactions", "insights"];

export default function Header({ activeTab, setActiveTab }) {
  const { role, setRole, isAdmin } = useApp();

  return (
    <>
      <header style={styles.header}>
        <div style={styles.inner}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>
              <svg
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#fff"
                strokeWidth="2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span style={styles.logoText}>FinTrack</span>
          </div>

          <nav style={styles.nav}>
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={styles.navBtn(activeTab === tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>

          <div style={styles.roleWrap}>
            <span style={styles.roleLabel}>Role:</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={styles.select}
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>
      </header>

      {isAdmin && (
        <div style={styles.adminBanner}>
          ⚡ Admin mode — you can add, edit &amp; delete transactions
        </div>
      )}
    </>
  );
}

const styles = {
  header: {
    background: "#1a1d27",
    borderBottom: "1px solid rgba(255,255,255,0.07)",
    padding: "0 24px",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  inner: {
    maxWidth: 1080,
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 60,
    gap: 16,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexShrink: 0,
  },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: 9,
    background: "#6366f1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontWeight: 700,
    fontSize: 17,
    color: "#f1f5f9",
  },
  nav: {
    display: "flex",
    gap: 4,
  },
  navBtn: (active) => ({
    padding: "7px 18px",
    borderRadius: 9,
    border: "none",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: active ? 600 : 400,
    background: active ? "#6366f1" : "transparent",
    color: active ? "#fff" : "#64748b",
    transition: "all 0.2s",
  }),
  roleWrap: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
  },
  roleLabel: {
    fontSize: 12,
    color: "#64748b",
  },
  select: {
    background: "#232636",
    border: "1px solid rgba(255,255,255,0.09)",
    borderRadius: 8,
    padding: "5px 10px",
    color: "#f1f5f9",
    fontSize: 13,
    cursor: "pointer",
    outline: "none",
  },
  adminBanner: {
    background: "rgba(99,102,241,0.1)",
    borderBottom: "1px solid rgba(99,102,241,0.2)",
    padding: "6px 24px",
    textAlign: "center",
    fontSize: 12,
    color: "#818cf8",
    fontWeight: 500,
  },
};
