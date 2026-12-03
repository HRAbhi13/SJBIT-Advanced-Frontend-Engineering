import { useState } from "react";

type Page = "/" | "/movies" | "/snacks" | "*";

export function Mod01_StudentWorkspace() {
  const [page, setPage] = useState<Page>("/");
  const [movie, setMovie] = useState("");
  const [snacks, setSnacks] = useState<string[]>([]);

  const movieList = [
    { name: "Interstellar", price: 180, icon: "🚀" },
    { name: "Avengers", price: 200, icon: "🦸" },
    { name: "Inception", price: 150, icon: "🎬" }
  ];

  const snackList = [
    { name: "Popcorn", price: 100, icon: "🍿" },
    { name: "Burger", price: 150, icon: "🍔" },
    { name: "Nachos", price: 120, icon: "🧀" },
    { name: "Cold Drink", price: 60, icon: "🥤" }
  ];

  const total =
    (movieList.find((item) => item.name === movie)?.price || 0) +
    snackList
      .filter((item) => snacks.includes(item.name))
      .reduce((sum, item) => sum + item.price, 0);

  function selectSnack(name: string) {
    if (snacks.includes(name)) {
      setSnacks(snacks.filter((item) => item !== name));
    } else {
      setSnacks([...snacks, name]);
    }
  }

  return (
    <div style={{
      backgroundColor: "#eef2ff",
      minHeight: "100vh",
      padding: "25px",
      fontFamily: "Arial, sans-serif",
      color: "#1e293b"
    }}>

      <h1 style={{
        backgroundColor: "#172554",
        color: "white",
        padding: "25px",
        borderRadius: "12px"
      }}>
        🎬 MovieHub Cinema
      </h1>

      {/* Address Bar */}
      <div style={{
        backgroundColor: "white",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "20px"
      }}>
        🌐 cinema.app{page}
      </div>

      {/* Navigation */}
      <div>
        {[
          { name: "Home", path: "/" as Page },
          { name: "Movies", path: "/movies" as Page },
          { name: "Snacks", path: "/snacks" as Page },
          { name: "Test 404", path: "*" as Page }
        ].map((item) => (
          <button
            key={item.path}
            onClick={() => setPage(item.path)}
            style={{
              backgroundColor: page === item.path ? "#2563eb" : "#475569",
              color: "white",
              padding: "12px 20px",
              border: "none",
              borderRadius: "7px",
              margin: "5px",
              cursor: "pointer"
            }}
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* Home */}
      {page === "/" && (
        <div style={{
          backgroundColor: "#172554",
          color: "white",
          padding: "35px",
          marginTop: "25px",
          borderRadius: "12px"
        }}>
          <h1>Welcome to MovieHub 🍿</h1>
          <h2>Your Entertainment Starts Here!</h2>
          <p>Select your favourite movie and enjoy some snacks.</p>

          <button
            onClick={() => setPage("/movies")}
            style={{
              padding: "12px 20px",
              backgroundColor: "#f97316",
              color: "white",
              border: "none",
              borderRadius: "7px",
              cursor: "pointer"
            }}
          >
            Explore Movies
          </button>
        </div>
      )}

      {/* Movies */}
      {page === "/movies" && (
        <div>
          <h2>🎥 Choose Your Movie</h2>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "15px"
          }}>
            {movieList.map((item) => (
              <div key={item.name} style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "12px",
                width: "190px",
                border: movie === item.name
                  ? "2px solid #2563eb"
                  : "1px solid #cbd5e1"
              }}>
                <h1>{item.icon}</h1>
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>

                <button
                  onClick={() => setMovie(item.name)}
                  style={{
                    backgroundColor: movie === item.name ? "#16a34a" : "#2563eb",
                    color: "white",
                    padding: "10px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer"
                  }}
                >
                  {movie === item.name ? "Selected ✓" : "Select Movie"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Snacks */}
      {page === "/snacks" && (
        <div>
          <h2>🍿 Choose Your Snacks</h2>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "15px"
          }}>
            {snackList.map((item) => (
              <div key={item.name} style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "12px",
                width: "190px",
                border: snacks.includes(item.name)
                  ? "2px solid #2563eb"
                  : "1px solid #cbd5e1"
              }}>
                <h1>{item.icon}</h1>
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>

                <button
                  onClick={() => selectSnack(item.name)}
                  style={{
                    backgroundColor: snacks.includes(item.name) ? "#dc2626" : "#2563eb",
                    color: "white",
                    padding: "10px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer"
                  }}
                >
                  {snacks.includes(item.name) ? "Remove" : "Add Snack"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 404 */}
      {page === "*" && (
        <div style={{
          backgroundColor: "white",
          textAlign: "center",
          padding: "40px",
          marginTop: "25px",
          borderRadius: "12px"
        }}>
          <h1 style={{ fontSize: "70px", color: "#dc2626" }}>
            404
          </h1>

          <h2>Page Not Found!</h2>
          <p>Sorry, this page does not exist.</p>

          <button
            onClick={() => setPage("/")}
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              padding: "12px 22px",
              border: "none",
              borderRadius: "7px",
              cursor: "pointer"
            }}
          >
            Go Back Home
          </button>
        </div>
      )}

      {/* Booking Summary */}
      {page !== "*" && (
        <div style={{
          backgroundColor: "#172554",
          color: "white",
          padding: "22px",
          marginTop: "30px",
          borderRadius: "12px"
        }}>
          <h2>🧾 Booking Summary</h2>

          <p>Movie: {movie || "Not selected"}</p>

          <p>
            Snacks: {snacks.length > 0 ? snacks.join(", ") : "None"}
          </p>

          <h2 style={{ color: "#fbbf24" }}>
            Total: ₹{total}
          </h2>

          <button
            onClick={() => {
              setMovie("");
              setSnacks([]);
            }}
            style={{
              backgroundColor: "#dc2626",
              color: "white",
              padding: "11px 18px",
              border: "none",
              borderRadius: "7px",
              cursor: "pointer"
            }}
          >
            Clear Selection
          </button>
        </div>
      )}

      <p style={{
        textAlign: "center",
        marginTop: "30px",
        color: "#64748b"
      }}>
        © 2026 MovieHub Cinema
      </p>

    </div>
  );
}