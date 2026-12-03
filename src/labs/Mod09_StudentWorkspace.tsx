import React, { useEffect, useState } from "react";

type BookStatus = "available" | "borrowed";

interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  status: BookStatus;
  icon: string;
  description: string;
}

const books: Book[] = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    status: "available",
    icon: "📘",
    description:
      "Discover how small habits create remarkable results and transform your daily routine.",
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    status: "borrowed",
    icon: "💻",
    description:
      "Learn the principles of writing clean, readable and maintainable software.",
  },
  {
    id: 3,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    status: "available",
    icon: "📗",
    description:
      "Understand how people think about money, wealth, risk and financial decisions.",
  },
];

// REUSABLE BADGE

interface BadgeProps {
  status: BookStatus;
}

const Badge: React.FC<BadgeProps> = ({ status }) => {
  const colors: Record<BookStatus, React.CSSProperties> = {
    available: {
      background: "#063d2c",
      color: "#4ade80",
      border: "1px solid #166534",
    },
    borrowed: {
      background: "#422006",
      color: "#fb923c",
      border: "1px solid #9a3412",
    },
  };

  return (
    <span
      style={{
        ...colors[status],
        display: "inline-block",
        padding: "7px 13px",
        borderRadius: "30px",
        fontSize: "12px",
        fontWeight: 700,
        textTransform: "capitalize",
      }}
    >
      ● {status}
    </span>
  );
};

// REUSABLE MODAL

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "480px",
          background: "#111827",
          color: "#ffffff",
          border: "1px solid #334155",
          borderRadius: "22px",
          padding: "28px",
          boxShadow: "0 25px 80px rgba(0,0,0,0.6)",
        }}
      >
        {children}
      </div>
    </div>
  );
};

// MAIN WORKSPACE

export const Mod09_StudentWorkspace: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [success, setSuccess] = useState(false);

  const closeModal = () => {
    setSelectedBook(null);
    setSuccess(false);
  };

  const availableBooks = books.filter(
    (book) => book.status === "available"
  ).length;

  const pageStyle: React.CSSProperties = {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#080d19",
    color: "#f8fafc",
    padding: "35px 20px",
    boxSizing: "border-box",
    fontFamily: "Arial, sans-serif",
  };

  const cardStyle: React.CSSProperties = {
    backgroundColor: "#111c30",
    border: "1px solid #25334b",
    borderRadius: "20px",
    padding: "22px",
    boxSizing: "border-box",
  };

  const buttonStyle: React.CSSProperties = {
    width: "100%",
    padding: "13px",
    borderRadius: "11px",
    border: "1px solid #2563eb",
    backgroundColor: "#1d4ed8",
    color: "#ffffff",
    fontWeight: 700,
    fontSize: "14px",
    cursor: "pointer",
  };

  return (
    <div style={pageStyle}>
      <div style={{ maxWidth: "1150px", margin: "0 auto" }}>

        {/* HEADER */}

        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <div>
            <div
              style={{
                color: "#60a5fa",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "3px",
                marginBottom: "12px",
              }}
            >
              📚 NEXUS DIGITAL LIBRARY
            </div>

            <h1
              style={{
                fontSize: "clamp(27px, 5vw, 42px)",
                fontWeight: 900,
                margin: 0,
                color: "#ffffff",
              }}
            >
              Discover Your Next Read.
            </h1>

            <p style={{ color: "#94a3b8", lineHeight: 1.7 }}>
              Explore books. Discover ideas. Expand your knowledge.
            </p>
          </div>

          <div
            style={{
              background: "#17243b",
              border: "1px solid #334155",
              borderRadius: "16px",
              padding: "16px",
              fontSize: "30px",
            }}
          >
            🎓
          </div>
        </header>

        {/* STATISTICS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          {[
            { label: "Total Books", value: "03", color: "#60a5fa" },
            {
              label: "Available Books",
              value: `0${availableBooks}`,
              color: "#4ade80",
            },
            { label: "Borrowed Books", value: "01", color: "#fb923c" },
          ].map((item) => (
            <div key={item.label} style={cardStyle}>
              <p style={{ color: "#94a3b8", fontSize: "13px" }}>
                {item.label}
              </p>

              <h2
                style={{
                  fontSize: "32px",
                  color: item.color,
                  margin: "10px 0 0",
                }}
              >
                {item.value}
              </h2>
            </div>
          ))}
        </div>

        {/* BOOK COLLECTION */}

        <div style={{ marginBottom: "24px" }}>
          <p
            style={{
              color: "#60a5fa",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "2px",
            }}
          >
            CURATED COLLECTION
          </p>

          <h2 style={{ fontSize: "25px", marginTop: "8px" }}>
            Featured Books
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))",
            gap: "22px",
          }}
        >
          {books.map((book) => (
            <div
              key={book.id}
              style={{
                ...cardStyle,
                padding: 0,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "150px",
                  background:
                    "linear-gradient(135deg, #172554, #1e293b, #312e81)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "65px",
                  position: "relative",
                }}
              >
                {book.icon}

                <div style={{ position: "absolute", top: "15px", left: "15px" }}>
                  <Badge status={book.status} />
                </div>
              </div>

              <div style={{ padding: "22px" }}>
                <p
                  style={{
                    color: "#60a5fa",
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "1px",
                  }}
                >
                  {book.category.toUpperCase()}
                </p>

                <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>
                  {book.title}
                </h3>

                <p style={{ color: "#94a3b8", fontSize: "13px" }}>
                  By {book.author}
                </p>

                <p
                  style={{
                    color: "#94a3b8",
                    fontSize: "13px",
                    lineHeight: 1.7,
                    minHeight: "65px",
                  }}
                >
                  {book.description}
                </p>

                <button
                  style={buttonStyle}
                  onClick={() => setSelectedBook(book)}
                >
                  Borrow Details →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER */}

        <footer
          style={{
            marginTop: "50px",
            paddingTop: "22px",
            borderTop: "1px solid #25334b",
            color: "#64748b",
            fontSize: "12px",
            textAlign: "center",
          }}
        >
          © 2026 NEXUS Digital Library · Read More. Learn More.
        </footer>
      </div>

      {/* MODAL */}

      <Modal
        isOpen={selectedBook !== null}
        onClose={closeModal}
      >
        {selectedBook && (
          <>
            {!success ? (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <h2 style={{ fontSize: "23px" }}>Borrow Details</h2>

                  <button
                    onClick={closeModal}
                    style={{
                      background: "#273449",
                      color: "white",
                      border: "none",
                      padding: "9px 13px",
                      borderRadius: "9px",
                      cursor: "pointer",
                    }}
                  >
                    ✕
                  </button>
                </div>

                <div
                  style={{
                    background: "#1e293b",
                    borderRadius: "15px",
                    padding: "18px",
                    margin: "20px 0",
                  }}
                >
                  <div style={{ fontSize: "35px" }}>{selectedBook.icon}</div>

                  <h3>{selectedBook.title}</h3>

                  <p style={{ color: "#94a3b8", fontSize: "13px" }}>
                    {selectedBook.author}
                  </p>

                  <Badge status={selectedBook.status} />
                </div>

                {selectedBook.status === "available" ? (
                  <button
                    onClick={() => setSuccess(true)}
                    style={buttonStyle}
                  >
                    Confirm Borrow Request →
                  </button>
                ) : (
                  <p
                    style={{
                      color: "#fb923c",
                      background: "#422006",
                      padding: "15px",
                      borderRadius: "10px",
                      fontSize: "13px",
                    }}
                  >
                    This book is currently borrowed and unavailable.
                  </p>
                )}

                <p
                  style={{
                    color: "#64748b",
                    fontSize: "11px",
                    textAlign: "center",
                    marginTop: "20px",
                  }}
                >
                  Press ESC or click outside to close.
                </p>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ fontSize: "55px" }}>✅</div>

                <h2 style={{ color: "#4ade80" }}>
                  Request Submitted!
                </h2>

                <p style={{ color: "#94a3b8", lineHeight: 1.7 }}>
                  Your request for {selectedBook.title} has been submitted.
                </p>

                <button
                  onClick={closeModal}
                  style={{
                    ...buttonStyle,
                    background: "#15803d",
                    borderColor: "#15803d",
                    marginTop: "15px",
                  }}
                >
                  Done
                </button>
              </div>
            )}
          </>
        )}
      </Modal>
    </div>
  );
};