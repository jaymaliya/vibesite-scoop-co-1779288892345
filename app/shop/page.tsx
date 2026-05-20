"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

const products = [
  { id: 1, img: "/product-1.jpg", name: "chunky, round, grey-brown", description: "A chunky, round, grey-brown ceramic bowl filled with yellow ice cream scoops containing", price: 0, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "scoop textured pale", description: "A scoop of textured pale green pistachio ice cream, topped with chopped pistachios, in a", price: 30, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "premium product", description: "a premium product", price: 40, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "chunky white ceramic", description: "A chunky white ceramic footed bowl with a blue ornate pattern holds scoops of light", price: 50, badge: "" }
];

export default function ShopPage() {
  const router = useRouter();
  const { addItem } = useCart();
  const [activeFilter, setActiveFilter] = useState("All Flavours");
  const [addedStates, setAddedStates] = useState<{ [key: number]: boolean }>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filters = ["All Flavours", "Classic", "Seasonal", "Vegan"];

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .is-hidden { opacity: 0; transform: translateY(32px); transition: opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1); }
      .visible { opacity: 1; transform: translateY(0); }
      .card-hover { transition: transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s cubic-bezier(0.4,0,0.2,1); }
      .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
      .btn-lift { transition: transform 0.15s cubic-bezier(0.4,0,0.2,1), box-shadow 0.15s cubic-bezier(0.4,0,0.2,1); }
      .btn-lift:hover { transform: scale(1.02); }
      .btn-lift:active { transform: scale(0.98); }
      .img-zoom { transition: transform 0.7s cubic-bezier(0.4,0,0.2,1); }
      .img-zoom:hover { transform: scale(1.06); }
      .material-symbols-outlined { font-family: 'Material Symbols Outlined'; font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; font-size: 24px; line-height: 1; display: inline-block; }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    els.forEach((el) => el.classList.add("is-hidden"));
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("is-hidden");
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleAddToCart = (p: typeof products[0]) => {
    addItem({
      id: crypto.randomUUID(),
      name: p.name,
      price: p.price,
      quantity: 1,
      image: p.img,
    });
    setAddedStates((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => {
      setAddedStates((prev) => ({ ...prev, [p.id]: false }));
    }, 1500);
  };

  const handleCardClick = (p: typeof products[0]) => {
    router.push(
      `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
    );
  };

  return (
    <div
      style={{
        background: "#0a0a0a",
        color: "#ffffff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* Trust Strip */}
      <div
        style={{
          background: "#6BCB77",
          color: "#0a0a0a",
          textAlign: "center",
          padding: "8px 16px",
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        ★★★★★ 4.8 &nbsp;|&nbsp; 10,000+ Customers &nbsp;|&nbsp; Free Shipping &nbsp;|&nbsp; Made in India
      </div>

      {/* Nav */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          width: "100%",
          background: "rgba(10,10,10,0.9)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "16px 24px",
          }}
        >
          {/* Brand */}
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#6BCB77",
              fontSize: "20px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              transition: "transform 0.2s",
              padding: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Scoop &amp; Co.
          </button>

          {/* Desktop Nav Links */}
          <ul
            style={{
              display: "flex",
              gap: "32px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
            className="hidden md:flex"
          >
            {[
              { label: "Shop", path: "/shop" },
              { label: "Artisans", path: "/artisans" },
              { label: "Story", path: "/story" },
              { label: "Journal", path: "/journal" },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => router.push(item.path)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: item.label === "Shop" ? "#6BCB77" : "rgba(255,255,255,0.7)",
                    borderBottom: item.label === "Shop" ? "2px solid #6BCB77" : "none",
                    paddingBottom: item.label === "Shop" ? "4px" : "0",
                    fontSize: "13px",
                    fontWeight: item.label === "Shop" ? 700 : 400,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    transition: "transform 0.2s, color 0.2s",
                    padding: item.label === "Shop" ? "0 0 4px 0" : "0",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                    e.currentTarget.style.color = "#6BCB77";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.color =
                      item.label === "Shop" ? "#6BCB77" : "rgba(255,255,255,0.7)";
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "#6BCB77" }}>
            <button
              aria-label="shopping_bag"
              onClick={() => router.push("/checkout")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#6BCB77",
                transition: "transform 0.2s",
                padding: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <span className="material-symbols-outlined">shopping_bag</span>
            </button>
            <button
              aria-label="person"
              onClick={() => router.push("/account")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#6BCB77",
                transition: "transform 0.2s",
                padding: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <span className="material-symbols-outlined">person</span>
            </button>
            <button
              aria-label="menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#6BCB77",
                transition: "transform 0.2s",
                padding: 0,
                display: "block",
              }}
              className="md:hidden"
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            style={{
              background: "rgba(10,10,10,0.98)",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              padding: "16px 24px",
            }}
          >
            {[
              { label: "Shop", path: "/shop" },
              { label: "Artisans", path: "/artisans" },
              { label: "Story", path: "/story" },
              { label: "Journal", path: "/journal" },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => { router.push(item.path); setMobileMenuOpen(false); }}
                style={{
                  display: "block",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: item.label === "Shop" ? "#6BCB77" : "rgba(255,255,255,0.7)",
                  fontSize: "14px",
                  fontWeight: 400,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  padding: "12px 0",
                  width: "100%",
                  textAlign: "left",
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main style={{ flexGrow: 1 }}>
        {/* Editorial Header */}
        <header
          className="reveal"
          style={{
            paddingTop: "100px",
            paddingBottom: "48px",
            paddingLeft: "24px",
            paddingRight: "24px",
            maxWidth: "1280px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(48px, 8vw, 96px)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#ffffff",
              marginBottom: "24px",
              lineHeight: 1.05,
            }}
          >
            Artisanal Batch
          </h1>
          <p
            style={{
              fontSize: "16px",
              color: "rgba(255,255,255,0.6)",
              maxWidth: "672px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Discover our curated collection of handcrafted ice creams. Made in small batches with
            heritage recipes and unapologetically premium ingredients.
          </p>
        </header>

        {/* Filters */}
        <section
          className="reveal"
          style={{
            paddingBottom: "48px",
            paddingLeft: "24px",
            paddingRight: "24px",
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "16px",
            }}
          >
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="btn-lift"
                style={{
                  padding: "8px 24px",
                  borderRadius: "9999px",
                  border:
                    activeFilter === f
                      ? "1px solid #6BCB77"
                      : "1px solid rgba(255,255,255,0.1)",
                  color: activeFilter === f ? "#6BCB77" : "#ffffff",
                  background: activeFilter === f ? "rgba(107,203,119,0.1)" : "transparent",
                  fontSize: "12px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  if (activeFilter !== f) {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
                    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeFilter !== f) {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </section>

        {/* Product Grid */}
        <section
          className="reveal"
          style={{
            paddingLeft: "24px",
            paddingRight: "24px",
            paddingBottom: "100px",
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))",
              gap: "40px",
            }}
          >
            {products.map((p, index) => {
              const badges = [
                { label: "Bestseller", style: { background: "#6BCB77", color: "#0a0a0a" } },
                null,
                { label: "Limited", style: { background: "rgba(255,255,255,0.1)", color: "#ffffff", border: "1px solid rgba(255,255,255,0.1)" } },
                null,
              ];
              const badge = badges[index];

              return (
                <div
                  key={p.id}
                  className="card-hover"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleCardClick(p)}
                >
                  {/* Image Container */}
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "3/4",
                      overflow: "hidden",
                      borderRadius: "12px",
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "#1a1a1a",
                      marginBottom: "24px",
                    }}
                  >
                    <div style={{ overflow: "hidden", borderRadius: "inherit", width: "100%", height: "100%" }}>
                      <img
                        src={p.img}
                        alt={p.name}
                        className="img-zoom"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </div>
                    {badge && (
                      <div style={{ position: "absolute", top: "16px", left: "16px" }}>
                        <span
                          style={{
                            ...badge.style,
                            padding: "4px 12px",
                            borderRadius: "9999px",
                            fontSize: "11px",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: "0.12em",
                          }}
                        >
                          {badge.label}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Info */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div style={{ flex: 1, paddingRight: "16px" }}>
                      <h3
                        style={{
                          fontSize: "18px",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          color: "#ffffff",
                          marginBottom: "8px",
                          marginTop: 0,
                        }}
                      >
                        {p.name}
                      </h3>
                      <p
                        style={{
                          fontSize: "14px",
                          color: "rgba(255,255,255,0.6)",
                          marginBottom: "16px",
                          marginTop: 0,
                          lineHeight: 1.6,
                        }}
                      >
                        {p.description}
                      </p>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <span
                        style={{
                          fontSize: "18px",
                          fontWeight: 700,
                          color: "#6BCB77",
                          display: "block",
                        }}
                      >
                        ₹ {p.price}
                      </span>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    className="btn-lift"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(p);
                    }}
                    style={{
                      width: "100%",
                      padding: "16px",
                      borderRadius: "9999px",
                      border: addedStates[p.id]
                        ? "1px solid #6BCB77"
                        : "1px solid rgba(255,255,255,0.2)",
                      background: addedStates[p.id] ? "rgba(107,203,119,0.1)" : "transparent",
                      color: addedStates[p.id] ? "#6BCB77" : "#ffffff",
                      fontSize: "12px",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      cursor: "pointer",
                      transition: "all 0.3s",
                      marginTop: "16px",
                    }}
                    onMouseEnter={(e) => {
                      if (!addedStates[p.id]) {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)";
                        e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!addedStates[p.id]) {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                        e.currentTarget.style.background = "transparent";
                      }
                    }}
                  >
                    {addedStates[p.id] ? "Added ✓" : "Add to Cart"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          width: "100%",
          background: "#050505",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "48px 24px",
            gap: "32px",
          }}
        >
          <div style={{ textAlign: "left" }}>
            <h2
              style={{
                fontSize: "18px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: "#ffffff",
                marginBottom: "8px",
                marginTop: 0,
              }}
            >
              Scoop &amp; Co.
            </h2>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.5)", margin: 0 }}>
              © 2024 Scoop &amp; Co. Proudly Made in India.
            </p>
          </div>
          <ul
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "32px 32px",
              listStyle: "none",
              margin: 0,
              padding: 0,
              justifyContent: "flex-end",
            }}
          >
            {[
              { label: "Privacy Policy", path: "/privacy" },
              { label: "Terms of Service", path: "/terms" },
              { label: "Shipping", path: "/shipping" },
              { label: "Contact", path: "/contact" },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => router.push(item.path)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "14px",
                    padding: 0,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#6BCB77")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}