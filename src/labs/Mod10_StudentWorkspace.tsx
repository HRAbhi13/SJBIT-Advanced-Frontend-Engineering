import React, { useEffect, useState } from "react";

// TYPES

type FoodCategory = "All" | "Indian" | "Italian" | "Asian" | "Desserts";

interface FoodItem {
  id: number;
  name: string;
  category: Exclude<FoodCategory, "All">;
  price: string;
  rating: string;
  time: string;
  icon: string;
  description: string;
  tag: string;
}

// FOOD DATA

const foodData: FoodItem[] = [
  {
    id: 1,
    name: "Masala Dosa",
    category: "Indian",
    price: "₹80",
    rating: "4.9",
    time: "15 min",
    icon: "🥞",
    description:
      "Crispy golden dosa filled with delicious spiced potato masala, served with coconut chutney and sambar.",
    tag: "POPULAR",
  },
  {
    id: 2,
    name: "Paneer Tikka",
    category: "Indian",
    price: "₹180",
    rating: "4.8",
    time: "20 min",
    icon: "🍢",
    description:
      "Soft paneer cubes marinated in aromatic Indian spices and grilled to perfection.",
    tag: "CHEF'S PICK",
  },
  {
    id: 3,
    name: "Margherita Pizza",
    category: "Italian",
    price: "₹220",
    rating: "4.7",
    time: "25 min",
    icon: "🍕",
    description:
      "Classic Italian pizza topped with mozzarella cheese, fresh basil and rich tomato sauce.",
    tag: "BESTSELLER",
  },
  {
    id: 4,
    name: "Creamy Pasta",
    category: "Italian",
    price: "₹190",
    rating: "4.6",
    time: "20 min",
    icon: "🍝",
    description:
      "Delicious pasta tossed in a creamy sauce with herbs, vegetables and parmesan.",
    tag: "FAVORITE",
  },
  {
    id: 5,
    name: "Veg Sushi",
    category: "Asian",
    price: "₹250",
    rating: "4.8",
    time: "18 min",
    icon: "🍣",
    description:
      "Fresh vegetable sushi rolls prepared with seasoned rice and crisp vegetables.",
    tag: "TRENDING",
  },
  {
    id: 6,
    name: "Chocolate Cake",
    category: "Desserts",
    price: "₹120",
    rating: "4.9",
    time: "10 min",
    icon: "🍰",
    description:
      "Rich chocolate cake with soft layers and a smooth chocolate ganache topping.",
    tag: "SWEET PICK",
  },
];

// ASYNC DATA LOADER

const fetchFoodItems = async (): Promise<FoodItem[]> => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return foodData;
};

// CUSTOM USEFETCH HOOK

function useFetch<T>(loader: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);

        const result = await loader();

        if (active) {
          setData(result);
        }
      } catch {
        if (active) {
          setError("Unable to load items. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      active = false;
    };
  }, [loader]);

  return { data, loading, error };
}

// REUSABLE BADGE

const Badge: React.FC<{ category: string }> = ({ category }) => {
  const badgeColors: Record<string, React.CSSProperties> = {
    Indian: {
      background: "#422006",
      color: "#fbbf24",
      border: "1px solid #92400e",
    },
    Italian: {
      background: "#172554",
      color: "#60a5fa",
      border: "1px solid #1d4ed8",
    },
    Asian: {
      background: "#3b0764",
      color: "#c084fc",
      border: "1px solid #7e22ce",
    },
    Desserts: {
      background: "#500724",
      color: "#f9a8d4",
      border: "1px solid #9d174d",
    },
  };

  return (
    <span
      style={{
        ...badgeColors[category],
        padding: "6px 11px",
        borderRadius: "30px",
        fontSize: "11px",
        fontWeight: 800,
      }}
    >
      {category}
    </span>
  );
};

// MAIN COMPONENT

export const Mod10_StudentWorkspace: React.FC = () => {
  const { data, loading, error } = useFetch(fetchFoodItems);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<FoodCategory>("All");
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);

  const categories: FoodCategory[] = [
    "All",
    "Indian",
    "Italian",
    "Asian",
    "Desserts",
  ];

  // READ URL PARAMETERS ON INITIAL LOAD

  useEffect(() => {
    const currentUrl = new URL(window.location.href);
    const params = currentUrl.searchParams;

    const urlSearch = params.get("search") || "";
    const urlCategory = params.get("category") as FoodCategory | null;

    setSearch(urlSearch);

    if (urlCategory && categories.includes(urlCategory)) {
      setCategory(urlCategory);
    }

    const match = window.location.pathname.match(/^\/items\/(\d+)\/?$/);

    if (match) {
      const itemId = Number(match[1]);
      const foundItem = foodData.find((item) => item.id === itemId);

      if (foundItem) {
        setSelectedItem(foundItem);
      }
    }
  }, []);

  // UPDATE URL WHEN SEARCH OR CATEGORY CHANGES

  useEffect(() => {
    const currentUrl = new URL(window.location.href);

    if (search.trim()) {
      currentUrl.searchParams.set("search", search.trim());
    } else {
      currentUrl.searchParams.delete("search");
    }

    if (category !== "All") {
      currentUrl.searchParams.set("category", category);
    } else {
      currentUrl.searchParams.delete("category");
    }

    window.history.replaceState(
      window.history.state,
      "",
      currentUrl.pathname + currentUrl.search
    );
  }, [search, category]);

  // BROWSER BACK BUTTON SUPPORT

  useEffect(() => {
    const handlePopState = () => {
      const match = window.location.pathname.match(/^\/items\/(\d+)\/?$/);

      if (match) {
        const item = foodData.find(
          (food) => food.id === Number(match[1])
        );

        setSelectedItem(item || null);
      } else {
        setSelectedItem(null);
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // OPEN DETAIL VIEW

  const openDetails = (item: FoodItem) => {
    const currentUrl = new URL(window.location.href);

    window.history.pushState(
      { itemId: item.id },
      "",
      `/items/${item.id}${currentUrl.search}`
    );

    setSelectedItem(item);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // GO BACK TO EXPLORER

  const goBack = () => {
    if (window.location.pathname.startsWith("/items/")) {
      window.history.back();
    } else {
      setSelectedItem(null);
    }
  };

  // FILTER ITEMS

  const filteredItems = (data || []).filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // MAIN STYLES

  const pageStyle: React.CSSProperties = {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#080d19",
    color: "#f8fafc",
    padding: "35px 20px",
    boxSizing: "border-box",
    fontFamily: "Arial, sans-serif",
  };

  const panelStyle: React.CSSProperties = {
    backgroundColor: "#111c30",
    border: "1px solid #26354d",
    borderRadius: "18px",
  };

  const buttonStyle: React.CSSProperties = {
    border: "none",
    borderRadius: "10px",
    padding: "12px 18px",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontWeight: 700,
    cursor: "pointer",
  };

  return (
    <div style={pageStyle}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* HEADER */}

        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "35px",
          }}
        >
          <div>
            <p
              style={{
                color: "#60a5fa",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "3px",
              }}
            >
              NEXUS DISCOVERY
            </p>

            <h1
              style={{
                fontSize: "clamp(30px, 5vw, 46px)",
                fontWeight: 900,
                margin: "12px 0",
                color: "#ffffff",
              }}
            >
              Food Explorer<span style={{ color: "#3b82f6" }}>.</span>
            </h1>

            <p style={{ color: "#94a3b8", fontSize: "14px" }}>
              Discover amazing food from around the world.
            </p>
          </div>

          <div
            style={{
              ...panelStyle,
              padding: "15px 20px",
              fontSize: "25px",
            }}
          >
            🍽️
          </div>
        </header>

        {/* STATS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "15px",
            marginBottom: "35px",
          }}
        >
          {[
            { label: "Total Dishes", value: "06", icon: "🍴" },
            { label: "Categories", value: "04", icon: "🗂️" },
            { label: "Top Rating", value: "4.9 ★", icon: "⭐" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{ ...panelStyle, padding: "20px" }}
            >
              <p style={{ color: "#94a3b8", fontSize: "13px" }}>
                {stat.icon} {stat.label}
              </p>

              <h2
                style={{
                  fontSize: "27px",
                  margin: "10px 0 0",
                  color: "#60a5fa",
                }}
              >
                {stat.value}
              </h2>
            </div>
          ))}
        </div>

        {/* DETAIL VIEW */}

        {selectedItem ? (
          <div
            style={{
              ...panelStyle,
              padding: "clamp(20px, 5vw, 40px)",
              maxWidth: "750px",
              margin: "0 auto",
            }}
          >
            <button
              onClick={goBack}
              style={{
                ...buttonStyle,
                backgroundColor: "#25344d",
                marginBottom: "30px",
              }}
            >
              ← Back
            </button>

            <div
              style={{
                background: "linear-gradient(135deg, #172554, #312e81)",
                borderRadius: "20px",
                minHeight: "220px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "100px",
                marginBottom: "25px",
              }}
            >
              {selectedItem.icon}
            </div>

            <Badge category={selectedItem.category} />

            <h2
              style={{
                fontSize: "32px",
                margin: "18px 0 10px",
                color: "#ffffff",
              }}
            >
              {selectedItem.name}
            </h2>

            <p style={{ color: "#94a3b8", lineHeight: 1.8 }}>
              {selectedItem.description}
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "12px",
                marginTop: "25px",
              }}
            >
              {[
                ["PRICE", selectedItem.price],
                ["RATING", `★ ${selectedItem.rating}`],
                ["TIME", selectedItem.time],
              ].map(([label, value]) => (
                <div
                  key={label}
                  style={{
                    background: "#080d19",
                    borderRadius: "12px",
                    padding: "15px 8px",
                    textAlign: "center",
                  }}
                >
                  <p style={{ color: "#64748b", fontSize: "10px" }}>
                    {label}
                  </p>

                  <strong style={{ color: "#60a5fa" }}>
                    {value}
                  </strong>
                </div>
              ))}
            </div>

            <p
              style={{
                color: "#64748b",
                fontSize: "12px",
                marginTop: "25px",
              }}
            >
              Item ID: /items/{selectedItem.id}
            </p>
          </div>
        ) : (
          <>
            {/* SEARCH */}

            <section
              style={{
                ...panelStyle,
                padding: "22px",
                marginBottom: "25px",
              }}
            >
              <label
                style={{
                  display: "block",
                  fontSize: "13px",
                  fontWeight: 700,
                  marginBottom: "12px",
                }}
              >
                Search your next favorite dish
              </label>

              <input
                type="text"
                placeholder="Search pizza, dosa, pasta..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  background: "#080d19",
                  border: "1px solid #334155",
                  borderRadius: "12px",
                  padding: "16px",
                  color: "#ffffff",
                  fontSize: "14px",
                  outline: "none",
                }}
              />
            </section>

            {/* CATEGORY FILTER */}

            <section style={{ marginBottom: "30px" }}>
              <p
                style={{
                  color: "#94a3b8",
                  fontSize: "12px",
                  fontWeight: 700,
                  marginBottom: "15px",
                }}
              >
                EXPLORE CATEGORIES
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                {categories.map((item) => (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    style={{
                      padding: "11px 17px",
                      borderRadius: "30px",
                      border:
                        category === item
                          ? "1px solid #3b82f6"
                          : "1px solid #334155",
                      background:
                        category === item ? "#1d4ed8" : "#111c30",
                      color: "#ffffff",
                      fontSize: "12px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            {/* RESULTS HEADER */}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "10px",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <h2 style={{ fontSize: "23px" }}>
                Explore Dishes
              </h2>

              <span style={{ color: "#64748b", fontSize: "12px" }}>
                {filteredItems.length} results found
              </span>
            </div>

            {/* LOADING STATE */}

            {loading && (
              <div
                style={{
                  ...panelStyle,
                  padding: "50px 20px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "40px" }}>🍽️</div>

                <h3 style={{ color: "#60a5fa" }}>
                  Loading delicious dishes...
                </h3>

                <p style={{ color: "#94a3b8", fontSize: "13px" }}>
                  Preparing your discovery experience.
                </p>
              </div>
            )}

            {/* ERROR STATE */}

            {error && (
              <div
                style={{
                  ...panelStyle,
                  padding: "30px",
                  textAlign: "center",
                }}
              >
                <h3 style={{ color: "#f87171" }}>{error}</h3>
              </div>
            )}

            {/* SUCCESS STATE / FOOD CARDS */}

            {!loading && !error && (
              <>
                {filteredItems.length > 0 ? (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                      gap: "22px",
                    }}
                  >
                    {filteredItems.map((item) => (
                      <article
                        key={item.id}
                        onClick={() => openDetails(item)}
                        style={{
                          ...panelStyle,
                          padding: 0,
                          overflow: "hidden",
                          cursor: "pointer",
                          transition: "transform 0.2s, border-color 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "translateY(-5px)";
                          e.currentTarget.style.borderColor = "#3b82f6";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "translateY(0)";
                          e.currentTarget.style.borderColor = "#26354d";
                        }}
                      >
                        {/* CARD IMAGE */}

                        <div
                          style={{
                            height: "165px",
                            background:
                              "linear-gradient(135deg, #172554, #1e293b, #312e81)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "75px",
                            position: "relative",
                          }}
                        >
                          {item.icon}

                          <span
                            style={{
                              position: "absolute",
                              top: "15px",
                              right: "15px",
                              background: "#080d19",
                              color: "#fbbf24",
                              padding: "7px 10px",
                              borderRadius: "20px",
                              fontSize: "11px",
                              fontWeight: 800,
                            }}
                          >
                            ★ {item.rating}
                          </span>
                        </div>

                        {/* CARD CONTENT */}

                        <div style={{ padding: "20px" }}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              flexWrap: "wrap",
                              gap: "10px",
                            }}
                          >
                            <Badge category={item.category} />

                            <span
                              style={{
                                color: "#64748b",
                                fontSize: "11px",
                              }}
                            >
                              ⏱ {item.time}
                            </span>
                          </div>

                          <h3
                            style={{
                              fontSize: "20px",
                              margin: "18px 0 8px",
                              color: "#ffffff",
                            }}
                          >
                            {item.name}
                          </h3>

                          <p
                            style={{
                              color: "#94a3b8",
                              fontSize: "13px",
                              lineHeight: 1.7,
                              minHeight: "65px",
                            }}
                          >
                            {item.description}
                          </p>

                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              borderTop: "1px solid #26354d",
                              paddingTop: "16px",
                              marginTop: "15px",
                            }}
                          >
                            <strong
                              style={{
                                color: "#4ade80",
                                fontSize: "22px",
                              }}
                            >
                              {item.price}
                            </strong>

                            <span
                              style={{
                                color: "#60a5fa",
                                fontSize: "12px",
                                fontWeight: 800,
                              }}
                            >
                              View Details →
                            </span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      ...panelStyle,
                      padding: "50px 20px",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: "45px" }}>🔍</div>

                    <h3 style={{ marginTop: "15px" }}>
                      No dishes found
                    </h3>

                    <p style={{ color: "#94a3b8", fontSize: "13px" }}>
                      Try another search term or category.
                    </p>

                    <button
                      onClick={() => {
                        setSearch("");
                        setCategory("All");
                      }}
                      style={{ ...buttonStyle, marginTop: "15px" }}
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* FOOTER */}

        <footer
          style={{
            borderTop: "1px solid #26354d",
            marginTop: "50px",
            paddingTop: "22px",
            textAlign: "center",
            color: "#64748b",
            fontSize: "12px",
          }}
        >
          NEXUS FOOD EXPLORER · Built with React Hooks & Responsive UI
        </footer>
      </div>
    </div>
  );
};