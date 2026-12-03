import React, { useState } from "react";

const styles: Record<string, React.CSSProperties> = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "#f1f5f9",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },
  sidebar: {
    width: "240px",
    background: "#0f172a",
    color: "white",
    padding: "28px 18px",
    boxSizing: "border-box",
  },
  logo: {
    fontSize: "22px",
    fontWeight: 800,
    marginBottom: "40px",
    color: "#38bdf8",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  navButton: {
    padding: "14px",
    border: "none",
    borderRadius: "9px",
    background: "transparent",
    color: "#cbd5e1",
    textAlign: "left",
    cursor: "pointer",
    fontSize: "15px",
  },
  main: {
    flex: 1,
    minWidth: 0,
  },
  topbar: {
    height: "75px",
    background: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 35px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
  },
  content: {
    padding: "35px",
  },
  heading: {
    fontSize: "28px",
    margin: "0 0 10px",
  },
  subtitle: {
    color: "#64748b",
    marginBottom: "30px",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  },
  card: {
    background: "white",
    padding: "24px",
    borderRadius: "14px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.04)",
  },
  number: {
    fontSize: "30px",
    fontWeight: 800,
    margin: "12px 0 5px",
    color: "#0284c7",
  },
  panel: {
    background: "white",
    borderRadius: "14px",
    padding: "25px",
    minHeight: "180px",
  },
};

function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [active, setActive] = useState("Overview");

  const menu = ["Overview", "Books", "Members"];

  const handleNavigation = (item: string) => {
    setActive(item);

    const routes: Record<string, string> = {
      Overview: "/admin",
      Books: "/admin/books",
      Members: "/admin/members",
    };

    window.history.pushState({}, "", routes[item]);
  };

  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <div style={styles.logo}>NEXUS ADMIN</div>

        <p style={{ color: "#64748b", fontSize: "11px" }}>
          MANAGEMENT
        </p>

        <nav style={styles.nav}>
          {menu.map((item) => (
            <button
              key={item}
              onClick={() => handleNavigation(item)}
              style={{
                ...styles.navButton,
                background:
                  active === item ? "#1e293b" : "transparent",
                color: active === item ? "#38bdf8" : "#cbd5e1",
              }}
            >
              {item === "Overview" && "▦ "}
              {item === "Books" && "▤ "}
              {item === "Members" && "♙ "}
              {item}
            </button>
          ))}
        </nav>

        <div style={{ marginTop: "60px", color: "#64748b" }}>
          <small>LIBRARY MANAGEMENT SYSTEM</small>
        </div>
      </aside>

      <main style={styles.main}>
        <header style={styles.topbar}>
          <strong>Dashboard / {active}</strong>
          <span style={{ color: "#64748b" }}>
            Administrator ● Online
          </span>
        </header>

        <section style={styles.content}>{children}</section>
      </main>
    </div>
  );
}

export function Mod03_StudentWorkspace() {
  const path = window.location.pathname;

  let page = "Overview";

  if (path === "/admin/books") page = "Books";
  if (path === "/admin/members") page = "Members";

  return (
    <AdminLayout>
      <h1 style={styles.heading}>{page}</h1>

      <p style={styles.subtitle}>
        Welcome to your library management workspace.
      </p>

      {page === "Overview" && (
        <>
          <div style={styles.cards}>
            {[
              ["Total Books", "2,450", "+12% this month"],
              ["Active Members", "840", "+8% this month"],
              ["Books Issued", "326", "Currently borrowed"],
              ["Overdue Books", "18", "Needs attention"],
            ].map(([label, value, detail]) => (
              <div style={styles.card} key={label}>
                <div style={{ color: "#64748b" }}>{label}</div>
                <div style={styles.number}>{value}</div>
                <small style={{ color: "#94a3b8" }}>{detail}</small>
              </div>
            ))}
          </div>

          <div style={styles.panel}>
            <h2>Recent Activity</h2>
            <p>📚 New books added to the library.</p>
            <p>👤 New member registration completed.</p>
            <p>📖 Books successfully returned.</p>
          </div>
        </>
      )}

      {page === "Books" && (
        <div style={styles.panel}>
          <h2>Book Management</h2>
          <p>Manage your library book collection here.</p>
          <p>📘 React Fundamentals</p>
          <p>📗 Data Structures and Algorithms</p>
          <p>📙 Operating Systems</p>
        </div>
      )}

      {page === "Members" && (
        <div style={styles.panel}>
          <h2>Member Management</h2>
          <p>View and manage registered library members.</p>
          <p>👤 Rahul Sharma — Active</p>
          <p>👤 Priya Kumar — Active</p>
          <p>👤 Arjun Rao — Active</p>
        </div>
      )}
    </AdminLayout>
  );
}

export default Mod03_StudentWorkspace;