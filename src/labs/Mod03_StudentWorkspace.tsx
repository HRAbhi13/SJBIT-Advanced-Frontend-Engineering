import React, { useState } from "react";

/* ================================
   TYPES
================================ */

type Page = "overview" | "books" | "members";

/* ================================
   ADMIN LAYOUT
================================ */

interface AdminLayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  navigate: (page: Page) => void;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({
  children,
  currentPage,
  navigate,
}) => {
  const pageURLs: Record<Page, string> = {
    overview: "/admin",
    books: "/admin/books",
    members: "/admin/members",
  };

  return (
    <div className="library-app">

      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Inter, Arial, sans-serif;
        }

        .library-app {
          min-height: 100vh;
          background: #101713;
          color: #ecf5ee;
          display: flex;
        }

        .sidebar {
          width: 250px;
          min-height: 100vh;
          background: #151f19;
          border-right: 1px solid #29382e;
          padding: 28px 18px;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .logo {
          font-size: 23px;
          font-weight: 900;
          letter-spacing: -1px;
          padding: 5px 12px;
        }

        .logo span {
          color: #86efac;
        }

        .logo-sub {
          color: #84988a;
          font-size: 10px;
          letter-spacing: 2px;
          padding: 7px 12px 35px;
        }

        .menu-label {
          font-size: 10px;
          color: #718477;
          letter-spacing: 2px;
          padding: 0 12px;
          margin-bottom: 13px;
        }

        .nav-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 14px;
          border: none;
          background: transparent;
          color: #9bac9f;
          border-radius: 11px;
          cursor: pointer;
          text-align: left;
          font-size: 14px;
          margin-bottom: 7px;
          transition: .2s;
        }

        .nav-btn:hover {
          background: #25372a;
          color: white;
        }

        .nav-btn.active {
          background: #244a30;
          color: #86efac;
          box-shadow: inset 3px 0 #86efac;
        }

        .nav-icon {
          font-size: 18px;
        }

        .sidebar-bottom {
          margin-top: auto;
          background: #1c2b21;
          border: 1px solid #304837;
          padding: 17px;
          border-radius: 13px;
        }

        .sidebar-bottom small {
          color: #86efac;
          font-size: 10px;
          letter-spacing: 1px;
        }

        .sidebar-bottom p {
          color: #a9baad;
          font-size: 12px;
          line-height: 1.6;
        }

        .main-area {
          flex: 1;
          min-width: 0;
        }

        .topbar {
          height: 75px;
          border-bottom: 1px solid #29382e;
          background: #151f19;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 35px;
          gap: 15px;
        }

        .breadcrumb {
          color: #8b9d90;
          font-family: monospace;
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        .breadcrumb span {
          color: #86efac;
        }

        .admin-profile {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 12px;
          color: #b5c4b9;
        }

        .profile-avatar {
          height: 36px;
          width: 36px;
          background: #315c3c;
          color: #bbf7d0;
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-weight: 800;
        }

        .content {
          padding: 35px;
          max-width: 1450px;
          margin: auto;
          animation: appear .3s ease;
        }

        @keyframes appear {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .welcome {
          color: #86efac;
          font-size: 11px;
          letter-spacing: 3px;
          font-weight: 700;
        }

        .page-heading {
          font-size: clamp(27px, 4vw, 36px);
          letter-spacing: -1.5px;
          margin: 12px 0;
        }

        .subtitle {
          color: #84988a;
          font-size: 13px;
          line-height: 1.7;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-top: 30px;
        }

        .stat-box {
          padding: 23px;
          border-radius: 15px;
          background: linear-gradient(145deg, #1c2b21, #17231b);
          border: 1px solid #304837;
        }

        .stat-box small {
          color: #91a596;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .stat-box h2 {
          font-size: 31px;
          margin: 13px 0 5px;
        }

        .stat-box p {
          color: #86efac;
          font-size: 11px;
        }

        .section {
          margin-top: 35px;
        }

        .section-heading {
          font-size: 18px;
          margin-bottom: 18px;
        }

        .activity-box {
          background: #18241c;
          border: 1px solid #304837;
          border-radius: 14px;
          padding: 5px 20px;
        }

        .activity {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 17px 0;
          border-bottom: 1px solid #2a392f;
          font-size: 13px;
        }

        .activity:last-child {
          border: none;
        }

        .activity span:last-child {
          color: #86efac;
          font-size: 11px;
        }

        .book-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 18px;
          margin-top: 25px;
        }

        .book-card {
          background: #19271e;
          border: 1px solid #304837;
          border-radius: 15px;
          padding: 23px;
          transition: .2s;
        }

        .book-card:hover {
          transform: translateY(-5px);
          border-color: #86efac;
        }

        .book-cover {
          height: 145px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          font-size: 48px;
          background: linear-gradient(135deg, #315d3e, #1b3424);
          margin-bottom: 20px;
        }

        .book-card h3 {
          font-size: 16px;
          margin-bottom: 8px;
        }

        .book-card p {
          color: #8da092;
          font-size: 12px;
        }

        .badge {
          display: inline-block;
          background: #244a30;
          color: #86efac;
          border-radius: 20px;
          padding: 7px 12px;
          font-size: 10px;
          margin-top: 13px;
        }

        .member-table {
          width: 100%;
          border-collapse: collapse;
          background: #19271e;
          border-radius: 13px;
          overflow: hidden;
        }

        .member-table th,
        .member-table td {
          padding: 17px;
          text-align: left;
          border-bottom: 1px solid #304837;
          font-size: 12px;
        }

        .member-table th {
          color: #86efac;
          background: #213528;
          letter-spacing: 1px;
          font-size: 10px;
        }

        .member-table td {
          color: #c5d3c9;
        }

        .member-status {
          color: #86efac;
          background: #244a30;
          padding: 6px 10px;
          border-radius: 20px;
          font-size: 10px;
        }

        .footer {
          border-top: 1px solid #29382e;
          margin-top: 55px;
          padding-top: 20px;
          color: #66796b;
          font-size: 11px;
          text-align: center;
        }

        @media(max-width: 750px) {
          .sidebar {
            width: 75px;
            padding: 20px 9px;
          }

          .logo {
            font-size: 14px;
            padding: 5px;
          }

          .logo-sub,
          .menu-label,
          .nav-text,
          .sidebar-bottom,
          .admin-name {
            display: none;
          }

          .nav-btn {
            justify-content: center;
            padding: 14px 5px;
          }

          .topbar {
            padding: 0 15px;
          }

          .content {
            padding: 22px 15px;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .member-table th,
          .member-table td {
            padding: 12px 8px;
            font-size: 10px;
          }
        }
      `}</style>

      {/* LEFT SIDEBAR */}

      <aside className="sidebar">
        <div className="logo">
          LIBRA<span>FLOW.</span>
        </div>

        <div className="logo-sub">
          LIBRARY MANAGEMENT
        </div>

        <div className="menu-label">
          WORKSPACE
        </div>

        <button
          className={`nav-btn ${
            currentPage === "overview" ? "active" : ""
          }`}
          onClick={() => navigate("overview")}
        >
          <span className="nav-icon">◈</span>
          <span className="nav-text">Overview</span>
        </button>

        <button
          className={`nav-btn ${
            currentPage === "books" ? "active" : ""
          }`}
          onClick={() => navigate("books")}
        >
          <span className="nav-icon">▤</span>
          <span className="nav-text">Books</span>
        </button>

        <button
          className={`nav-btn ${
            currentPage === "members" ? "active" : ""
          }`}
          onClick={() => navigate("members")}
        >
          <span className="nav-icon">♙</span>
          <span className="nav-text">Members</span>
        </button>

        <div className="sidebar-bottom">
          <small>LIBRARY TIP ✦</small>
          <p>
            A book is a dream that you hold in your hands.
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}

      <main className="main-area">

        {/* TOP BAR */}

        <header className="topbar">
          <div className="breadcrumb">
            LIBRARY / ADMIN / <span>{pageURLs[currentPage]}</span>
          </div>

          <div className="admin-profile">
            <div className="profile-avatar">A</div>
            <span className="admin-name">Administrator</span>
          </div>
        </header>

        {/* CHILDREN SLOT */}

        <section className="content">
          {children}

          <div className="footer">
            LIBRAFLOW © 2026 · LIBRARY ADMINISTRATION SYSTEM
          </div>
        </section>

      </main>
    </div>
  );
};

/* ================================
   OVERVIEW PAGE
================================ */

const Overview = () => (
  <>
    <div className="welcome">MONDAY · LIBRARY CONTROL CENTER</div>

    <h1 className="page-heading">
      Good Morning, Admin 👋
    </h1>

    <p className="subtitle">
      Here's what's happening inside your library today.
      Manage your collection and keep track of your members.
    </p>

    <div className="stats-grid">
      <div className="stat-box">
        <small>TOTAL BOOKS</small>
        <h2>2,450</h2>
        <p>↗ 12% this month</p>
      </div>

      <div className="stat-box">
        <small>ACTIVE MEMBERS</small>
        <h2>864</h2>
        <p>↗ 8% this month</p>
      </div>

      <div className="stat-box">
        <small>BOOKS ISSUED</small>
        <h2>328</h2>
        <p>↗ 5% this week</p>
      </div>
    </div>

    <div className="section">
      <h2 className="section-heading">
        Recent Library Activity
      </h2>

      <div className="activity-box">
        <div className="activity">
          <span>📗 New book added to collection</span>
          <span>10 min ago</span>
        </div>

        <div className="activity">
          <span>👤 New member registered</span>
          <span>35 min ago</span>
        </div>

        <div className="activity">
          <span>📚 12 books successfully returned</span>
          <span>1 hour ago</span>
        </div>

        <div className="activity">
          <span>🔖 Membership renewed</span>
          <span>2 hours ago</span>
        </div>
      </div>
    </div>
  </>
);

/* ================================
   BOOKS PAGE
================================ */

const Books = () => {
  const books = [
    {
      title: "Atomic Habits",
      author: "James Clear",
      category: "Self Development",
      icon: "⚡",
    },
    {
      title: "Clean Code",
      author: "Robert C. Martin",
      category: "Programming",
      icon: "💻",
    },
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      category: "Fiction",
      icon: "🌍",
    },
    {
      title: "Deep Work",
      author: "Cal Newport",
      category: "Productivity",
      icon: "🧠",
    },
  ];

  return (
    <>
      <div className="welcome">COLLECTION MANAGEMENT</div>

      <h1 className="page-heading">Book Collection 📚</h1>

      <p className="subtitle">
        Explore the library's available books and categories.
      </p>

      <div className="stats-grid">
        <div className="stat-box">
          <small>TOTAL TITLES</small>
          <h2>2,450</h2>
        </div>

        <div className="stat-box">
          <small>AVAILABLE</small>
          <h2>2,122</h2>
        </div>

        <div className="stat-box">
          <small>ISSUED</small>
          <h2>328</h2>
        </div>
      </div>

      <div className="book-grid">
        {books.map((book) => (
          <div className="book-card" key={book.title}>
            <div className="book-cover">{book.icon}</div>

            <h3>{book.title}</h3>

            <p>By {book.author}</p>

            <span className="badge">{book.category}</span>
          </div>
        ))}
      </div>
    </>
  );
};

/* ================================
   MEMBERS PAGE
================================ */

const Members = () => {
  const members = [
    {
      id: "LM001",
      name: "Abhiram Hegde",
      department: "ISE",
      joined: "Jan 2026",
    },
    {
      id: "LM002",
      name: "Rahul Sharma",
      department: "CSE",
      joined: "Feb 2026",
    },
    {
      id: "LM003",
      name: "Sneha Reddy",
      department: "ISE",
      joined: "Mar 2026",
    },
    {
      id: "LM004",
      name: "Arjun Kumar",
      department: "CSE",
      joined: "Mar 2026",
    },
  ];

  return (
    <>
      <div className="welcome">MEMBER DIRECTORY</div>

      <h1 className="page-heading">Library Members ♙</h1>

      <p className="subtitle">
        Monitor registered members and their membership information.
      </p>

      <div className="stats-grid">
        <div className="stat-box">
          <small>TOTAL MEMBERS</small>
          <h2>864</h2>
        </div>

        <div className="stat-box">
          <small>ACTIVE MEMBERS</small>
          <h2>821</h2>
        </div>

        <div className="stat-box">
          <small>NEW THIS MONTH</small>
          <h2>43</h2>
        </div>
      </div>

      <div className="section">
        <h2 className="section-heading">Registered Members</h2>

        <div style={{ overflowX: "auto", borderRadius: 13 }}>
          <table className="member-table">
            <thead>
              <tr>
                <th>MEMBER ID</th>
                <th>NAME</th>
                <th>DEPARTMENT</th>
                <th>JOINED</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {members.map((member) => (
                <tr key={member.id}>
                  <td>{member.id}</td>
                  <td>{member.name}</td>
                  <td>{member.department}</td>
                  <td>{member.joined}</td>
                  <td>
                    <span className="member-status">Active</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

/* ================================
   MAIN APP / NESTED ROUTING
================================ */

const Mod03_StudentWorkspace: React.FC = () => {
  const getPageFromURL = (): Page => {
    const path = window.location.pathname;

    if (path === "/admin/books") return "books";

    if (path === "/admin/members") return "members";

    return "overview";
  };

  const [currentPage, setCurrentPage] = useState<Page>(getPageFromURL);

  const navigate = (page: Page) => {
    const routes: Record<Page, string> = {
      overview: "/admin",
      books: "/admin/books",
      members: "/admin/members",
    };

    window.history.pushState({}, "", routes[page]);

    setCurrentPage(page);
  };

  React.useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromURL());
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "books":
        return <Books />;

      case "members":
        return <Members />;

      default:
        return <Overview />;
    }
  };

  return (
    <AdminLayout
      currentPage={currentPage}
      navigate={navigate}
    >
      {renderPage()}
    </AdminLayout>
  );
};

export default Mod03_StudentWorkspace;