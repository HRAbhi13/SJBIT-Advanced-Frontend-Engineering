import React, { useEffect, useState } from "react";

interface Student {
  rollNo: string;
  name: string;
  branch: string;
  cgpa: number;
  year: string;
  email: string;
  color: string;
}

const students: Student[] = [
  {
    rollNo: "101",
    name: "Abhiram Hegde",
    branch: "ISE",
    cgpa: 7.7,
    year: "2nd Year",
    email: "abhiram@sjbit.edu.in",
    color: "#a78bfa",
  },
  {
    rollNo: "102",
    name: "Aayush Sharma",
    branch: "CSE",
    cgpa: 9.2,
    year: "2nd Year",
    email: "aayush@sjbit.edu.in",
    color: "#38bdf8",
  },
  {
    rollNo: "103",
    name: "Haarika Reddy",
    branch: "ISE",
    cgpa: 9.6,
    year: "2nd Year",
    email: "haarika@sjbit.edu.in",
    color: "#fb923c",
  },
  {
    rollNo: "104",
    name: "Akshay Hegde",
    branch: "CSE",
    cgpa: 8.5,
    year: "2nd Year",
    email: "akshay@sjbit.edu.in",
    color: "#4ade80",
  },
];

export const Mod02_StudentWorkspace: React.FC = () => {
  const [currentURL, setCurrentURL] = useState(
    window.location.pathname + window.location.search
  );

  const [search, setSearch] = useState("");

  const [branch, setBranch] = useState(
    new URLSearchParams(window.location.search).get("branch") || "ALL"
  );

  const navigate = (url: string) => {
    window.history.pushState({}, "", url);
    setCurrentURL(window.location.pathname + window.location.search);
  };

  useEffect(() => {
    const handleBack = () => {
      setCurrentURL(window.location.pathname + window.location.search);
      setBranch(
        new URLSearchParams(window.location.search).get("branch") || "ALL"
      );
    };

    window.addEventListener("popstate", handleBack);

    return () => window.removeEventListener("popstate", handleBack);
  }, []);

  const isDetailPage = currentURL.match(/^\/students\/([^/?]+)/);

  const rollNo = isDetailPage ? isDetailPage[1] : null;

  const selectedStudent = students.find(
    (student) => student.rollNo === rollNo
  );

  const updateBranch = (selectedBranch: string) => {
    setBranch(selectedBranch);

    const url =
      selectedBranch === "ALL"
        ? "/students"
        : `/students?branch=${selectedBranch}`;

    navigate(url);
  };

  const filteredStudents = students.filter((student) => {
    const matchesBranch =
      branch === "ALL" || student.branch === branch;

    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(search.toLowerCase());

    return matchesBranch && matchesSearch;
  });

  const openStudent = (id: string) => {
    navigate(`/students/${id}`);
  };

  const goHome = () => {
    setSearch("");
    setBranch("ALL");
    navigate("/students");
  };

  const styles = `
    * {
      box-sizing: border-box;
    }

    .directory {
      min-height: 100vh;
      background: #080b16;
      color: #f1f5f9;
      padding: 30px;
      font-family: Inter, Arial, sans-serif;
    }

    .main-container {
      max-width: 1150px;
      margin: auto;
    }

    .topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 15px;
      margin-bottom: 35px;
    }

    .brand {
      font-size: 23px;
      font-weight: 800;
      letter-spacing: -1px;
    }

    .brand span {
      color: #a78bfa;
    }

    .status {
      padding: 9px 15px;
      background: #151b2d;
      border: 1px solid #28314a;
      border-radius: 30px;
      color: #4ade80;
      font-size: 12px;
    }

    .address {
      background: #111729;
      border: 1px solid #29334d;
      padding: 14px 18px;
      border-radius: 12px;
      margin-bottom: 30px;
      color: #a78bfa;
      font-family: monospace;
      font-size: 14px;
      overflow-wrap: anywhere;
    }

    .hero {
      margin-bottom: 30px;
    }

    .eyebrow {
      color: #a78bfa;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 3px;
      text-transform: uppercase;
    }

    .hero h1 {
      font-size: clamp(30px, 5vw, 44px);
      margin: 12px 0;
      letter-spacing: -2px;
    }

    .hero p {
      color: #8490a9;
      font-size: 14px;
      line-height: 1.7;
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
      margin-bottom: 30px;
    }

    .stat-card {
      background: linear-gradient(145deg, #171e33, #101626);
      border: 1px solid #27314a;
      padding: 22px;
      border-radius: 16px;
    }

    .stat-card small {
      color: #8c99b3;
      font-size: 12px;
    }

    .stat-card h2 {
      font-size: 29px;
      margin: 12px 0 0;
    }

    .controls {
      display: flex;
      justify-content: space-between;
      gap: 15px;
      flex-wrap: wrap;
      margin-bottom: 22px;
    }

    .filters {
      display: flex;
      gap: 9px;
      flex-wrap: wrap;
    }

    .filter-btn {
      border: 1px solid #303b56;
      background: #141b2e;
      color: #aab5cb;
      padding: 11px 20px;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 600;
      transition: 0.2s;
    }

    .filter-btn.active,
    .filter-btn:hover {
      background: #8b5cf6;
      color: white;
      border-color: #8b5cf6;
    }

    .search-box {
      background: #141b2e;
      border: 1px solid #303b56;
      border-radius: 10px;
      padding: 12px 15px;
      color: white;
      outline: none;
      width: 270px;
      max-width: 100%;
    }

    .search-box:focus {
      border-color: #a78bfa;
    }

    .section-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 30px 0 18px;
      gap: 10px;
    }

    .section-title h2 {
      font-size: 19px;
    }

    .section-title span {
      color: #8c99b3;
      font-size: 12px;
    }

    .student-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
      gap: 18px;
    }

    .student-card {
      background: #131a2c;
      border: 1px solid #29334b;
      border-radius: 17px;
      padding: 23px;
      cursor: pointer;
      transition: 0.25s ease;
    }

    .student-card:hover {
      transform: translateY(-6px);
      border-color: #a78bfa;
      box-shadow: 0 12px 30px #00000040;
    }

    .avatar {
      width: 55px;
      height: 55px;
      border-radius: 15px;
      display: grid;
      place-items: center;
      font-size: 21px;
      font-weight: 800;
      margin-bottom: 20px;
    }

    .student-card h3 {
      font-size: 17px;
      margin-bottom: 7px;
    }

    .roll {
      color: #8995ae;
      font-size: 12px;
    }

    .tags {
      display: flex;
      gap: 8px;
      margin-top: 20px;
      flex-wrap: wrap;
    }

    .tag {
      background: #222b43;
      color: #c4b5fd;
      padding: 7px 11px;
      border-radius: 7px;
      font-size: 11px;
    }

    .cgpa {
      color: #4ade80;
    }

    .empty {
      padding: 50px 15px;
      text-align: center;
      color: #8995ae;
      background: #131a2c;
      border-radius: 15px;
      border: 1px dashed #303b56;
      grid-column: 1 / -1;
    }

    .detail-card {
      max-width: 600px;
      margin: 45px auto;
      background: linear-gradient(145deg, #171e33, #101626);
      border: 1px solid #343e59;
      border-radius: 22px;
      padding: 35px;
      text-align: center;
    }

    .detail-avatar {
      width: 90px;
      height: 90px;
      border-radius: 25px;
      display: grid;
      place-items: center;
      font-size: 35px;
      font-weight: 800;
      margin: 0 auto 22px;
    }

    .detail-card h1 {
      font-size: 28px;
      margin-bottom: 8px;
    }

    .detail-info {
      text-align: left;
      margin-top: 30px;
    }

    .detail-row {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 5px;
      border-bottom: 1px solid #303b56;
      font-size: 14px;
    }

    .detail-row span:first-child {
      color: #8995ae;
    }

    .detail-row span:last-child {
      font-weight: 700;
      text-align: right;
      overflow-wrap: anywhere;
    }

    .action-btn {
      background: #8b5cf6;
      color: white;
      border: none;
      border-radius: 10px;
      padding: 13px 20px;
      cursor: pointer;
      font-weight: 700;
      margin-top: 20px;
      transition: 0.2s;
    }

    .action-btn:hover {
      background: #7c3aed;
      transform: translateY(-2px);
    }

    .danger-btn {
      background: #dc3545;
      margin-left: 8px;
    }

    .danger-btn:hover {
      background: #b91c1c;
    }

    .not-found {
      text-align: center;
      padding: 65px 15px;
      background: #131a2c;
      border: 1px solid #303b56;
      border-radius: 20px;
      margin-top: 40px;
    }

    .not-found h1 {
      color: #fb7185;
      font-size: 65px;
      margin-bottom: 10px;
    }

    .footer {
      border-top: 1px solid #27314a;
      margin-top: 65px;
      padding-top: 22px;
      color: #65718b;
      font-size: 12px;
      text-align: center;
    }

    @media(max-width: 600px) {
      .directory {
        padding: 18px;
      }

      .stats {
        grid-template-columns: 1fr;
      }

      .search-box {
        width: 100%;
      }

      .controls {
        flex-direction: column;
      }

      .detail-card {
        padding: 23px;
      }
    }
  `;

  return (
    <div className="directory">
      <style>{styles}</style>

      <div className="main-container">

        {/* NAVIGATION */}

        <div className="topbar">
          <div className="brand">
            CAMPUS<span>OS.</span>
          </div>

          <div className="status">
            ● SYSTEM ONLINE
          </div>
        </div>

        {/* URL ADDRESS BAR */}

        <div className="address">
          🔗 localhost:5173{currentURL}
        </div>

        {/* STUDENT DETAIL PAGE */}

        {rollNo !== null ? (
          selectedStudent ? (
            <>
              <button className="filter-btn" onClick={goHome}>
                ← Back to Directory
              </button>

              <div className="detail-card">
                <div
                  className="detail-avatar"
                  style={{
                    background: `${selectedStudent.color}20`,
                    color: selectedStudent.color,
                  }}
                >
                  {selectedStudent.name.charAt(0)}
                </div>

                <div className="eyebrow">STUDENT PROFILE</div>

                <h1>{selectedStudent.name}</h1>

                <p className="roll">
                  STUDENT ID: #{selectedStudent.rollNo}
                </p>

                <div className="detail-info">
                  <div className="detail-row">
                    <span>Full Name</span>
                    <span>{selectedStudent.name}</span>
                  </div>

                  <div className="detail-row">
                    <span>Roll Number</span>
                    <span>{selectedStudent.rollNo}</span>
                  </div>

                  <div className="detail-row">
                    <span>Department</span>
                    <span>{selectedStudent.branch}</span>
                  </div>

                  <div className="detail-row">
                    <span>CGPA</span>
                    <span className="cgpa">
                      {selectedStudent.cgpa} / 10
                    </span>
                  </div>

                  <div className="detail-row">
                    <span>Academic Year</span>
                    <span>{selectedStudent.year}</span>
                  </div>

                  <div className="detail-row">
                    <span>Email</span>
                    <span>{selectedStudent.email}</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="not-found">
              <h1>404</h1>
              <h2>Student Not Found!</h2>
              <p style={{ color: "#8995ae", marginTop: 12 }}>
                No student exists with Roll Number #{rollNo}.
              </p>

              <button className="action-btn" onClick={goHome}>
                Return to Directory
              </button>
            </div>
          )
        ) : currentURL.split("?")[0] !== "/students" ? (
          <div className="not-found">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <button className="action-btn" onClick={goHome}>
              Go Home
            </button>
          </div>
        ) : (

          /* MAIN STUDENT DIRECTORY */

          <>
            <div className="hero">
              <div className="eyebrow">SJBIT · STUDENT MANAGEMENT</div>

              <h1>Student Directory<span style={{ color: "#a78bfa" }}>.</span></h1>

              <p>
                Explore student profiles, academic performance and
                department information.
                <br />
                One directory. Multiple departments. Endless possibilities.
              </p>
            </div>

            {/* STATISTICS */}

            <div className="stats">
              <div className="stat-card">
                <small>TOTAL STUDENTS</small>
                <h2>{students.length}</h2>
              </div>

              <div className="stat-card">
                <small>CSE STUDENTS</small>
                <h2>{students.filter(s => s.branch === "CSE").length}</h2>
              </div>

              <div className="stat-card">
                <small>ISE STUDENTS</small>
                <h2>{students.filter(s => s.branch === "ISE").length}</h2>
              </div>
            </div>

            {/* FILTERS AND SEARCH */}

            <div className="controls">
              <div className="filters">
                {["ALL", "CSE", "ISE"].map((item) => (
                  <button
                    key={item}
                    className={`filter-btn ${
                      branch === item ? "active" : ""
                    }`}
                    onClick={() => updateBranch(item)}
                  >
                    {item === "ALL" ? "✦ All" : item}
                  </button>
                ))}
              </div>

              <input
                className="search-box"
                type="text"
                placeholder="⌕ Search name or roll no..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* STUDENT CARDS */}

            <div className="section-title">
              <h2>✦ Students</h2>
              <span>{filteredStudents.length} RESULTS FOUND</span>
            </div>

            <div className="student-grid">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <div
                    className="student-card"
                    key={student.rollNo}
                    onClick={() => openStudent(student.rollNo)}
                  >
                    <div
                      className="avatar"
                      style={{
                        background: `${student.color}20`,
                        color: student.color,
                      }}
                    >
                      {student.name.charAt(0)}
                    </div>

                    <h3>{student.name}</h3>

                    <div className="roll">
                      ROLL NO: #{student.rollNo}
                    </div>

                    <div className="tags">
                      <span className="tag">{student.branch}</span>

                      <span className="tag cgpa">
                        ★ {student.cgpa} CGPA
                      </span>
                    </div>

                    <p style={{
                      color: "#a78bfa",
                      fontSize: 12,
                      marginTop: 20,
                    }}>
                      View Profile →
                    </p>
                  </div>
                ))
              ) : (
                <div className="empty">
                  <h2>🔎 No Students Found</h2>
                  <p style={{ marginTop: 10 }}>
                    Try another name or roll number.
                  </p>
                </div>
              )}
            </div>

            {/* TEST WRONG ROLL NUMBER */}

            <div style={{
              marginTop: 40,
              padding: 22,
              background: "#171426",
              border: "1px solid #51304b",
              borderRadius: 15,
            }}>
              <h3 style={{ color: "#fb7185" }}>
                🧪 Developer Testing Zone
              </h3>

              <p style={{
                color: "#a5aec1",
                fontSize: 13,
                marginTop: 10,
                lineHeight: 1.7,
              }}>
                Test dynamic routing by requesting a student
                profile that does not exist.
              </p>

              <button
                className="action-btn danger-btn"
                onClick={() => openStudent("999")}
              >
                Test Wrong Roll No (999) →
              </button>
            </div>
          </>
        )}

        <div className="footer">
          CAMPUSOS © 2026 · SJBIT STUDENT DIRECTORY · BUILT WITH REACT + TYPESCRIPT
        </div>

      </div>
    </div>
  );
};

export default Mod02_StudentWorkspace;