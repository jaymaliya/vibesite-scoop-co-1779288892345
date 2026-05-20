"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";
import { useState, useEffect } from "react";

export default function HomePage() {
  const router = useRouter();
  const { addItem } = useCart();
  const [email, setEmail] = useState("");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [hoveredCard1, setHoveredCard1] = useState(false);
  const [hoveredCard2, setHoveredCard2] = useState(false);
  const [hoveredHeroCta, setHoveredHeroCta] = useState(false);
  const [hoveredSubscribe, setHoveredSubscribe] = useState(false);
  const [hoveredReadStory, setHoveredReadStory] = useState(false);
  const [hoveredViewAll, setHoveredViewAll] = useState(false);
  const [img1Hovered, setImg1Hovered] = useState(false);
  const [img2Hovered, setImg2Hovered] = useState(false);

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

  const primary = "#C9A84C";
  const background = "#0A0A0A";
  const onBackground = "#e5e2e1";
  const surfaceVariant = "#9a9490";
  const surface = "#111111";
  const surfaceContainerHigh = "#1a1a1a";

  const navLinks = [
    { label: "Shop", action: () => router.push("/shop") },
    { label: "Artisans", action: () => router.push("/shop") },
    { label: "Story", action: () => router.push("/shop") },
    { label: "Journal", action: () => router.push("/shop") },
  ];

  const footerLinks = [
    { label: "Privacy Policy", href: "/shop" },
    { label: "Terms of Service", href: "/shop" },
    { label: "Shipping", href: "/shop" },
    { label: "Contact", href: "/shop" },
  ];

  return (
    <div
      className="page-enter"
      style={{
        background: background,
        color: onBackground,
        fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@300;400;500;600&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined');

        .is-hidden { opacity: 0; transform: translateY(32px); transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1), transform 0.7s cubic-bezier(0.4,0,0.2,1); }
        .visible { opacity: 1; transform: translateY(0); }
        .page-enter { animation: pageEnter 0.6s cubic-bezier(0.4,0,0.2,1) both; }
        @keyframes pageEnter { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        .btn-lift:hover { transform: scale(1.05); }
        .btn-lift:active { transform: scale(0.98); }
        .card-hover { transition: transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s cubic-bezier(0.4,0,0.2,1); }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
        .selection\\:bg-primary ::selection { background: #C9A84C; }
        * { box-sizing: border-box; }
        body { margin: 0; }
      `}</style>

      {/* TOP NAV BAR */}
      <header
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 50,
          background: "rgba(10,10,10,0.90)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.10)",
          transition: "all 0.3s ease",
        }}
      >
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            maxWidth: "1440px",
            margin: "0 auto",
            padding: "16px 24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
            <button
              onClick={() => router.push("/")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: primary,
                fontFamily: "'Playfair Display', serif",
                fontSize: "20px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                padding: 0,
              }}
            >
              Scoop &amp; Co.
            </button>
            <div
              style={{
                display: "flex",
                gap: "24px",
              }}
              className="hidden-mobile"
            >
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={link.action}
                  onMouseEnter={() => setHoveredNav(link.label)}
                  onMouseLeave={() => setHoveredNav(null)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color:
                      hoveredNav === link.label ? primary : "rgba(229,226,225,0.70)",
                    fontSize: "13px",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    position: "relative",
                    padding: "4px 0",
                    transition: "color 0.3s ease",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {link.label}
                  <span
                    style={{
                      position: "absolute",
                      bottom: "-4px",
                      left: 0,
                      height: "2px",
                      background: primary,
                      width: hoveredNav === link.label ? "100%" : "0%",
                      transition: "width 0.3s ease",
                      display: "block",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {["search", "person", "shopping_bag"].map((icon) => (
              <button
                key={icon}
                aria-label={icon}
                onClick={() =>
                  icon === "shopping_bag" ? router.push("/checkout") : undefined
                }
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: onBackground,
                  display: "flex",
                  alignItems: "center",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = primary)
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = onBackground)
                }
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "22px" }}
                >
                  {icon}
                </span>
              </button>
            ))}
          </div>
        </nav>
        <style>{`
          @media (max-width: 767px) { .hidden-mobile { display: none !important; } }
        `}</style>
      </header>

      {/* HERO SECTION */}
      <section
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(10,10,10,0.4), rgba(10,10,10,0.9)), url(https://lh3.googleusercontent.com/aida-public/AB6AXuAs8Zb2sabgLqytbm4RENAB99s1gOygK9PPW-SQ0dxTahdnNiBfB6MUnl2Xmr-WnhWONT9OhW3VAIGo5M5qTlZxjQI03Kh56nJ0CpWSMhvN9JIItqBTJic57kecyn5lFVkQFEsYGgulaklatvk0RozJ48L3erT7HoRIH3EBc9tLf-3B4RfGUVPNoFyRxGr4RA9wKzcR85NWZ-VGp3rJLD0PZwQZD8TVKxrF9Hb0rwBrHfd2NP4f8UvRo1MsWmiD4OMKqhyN9rckmT2E)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "80px",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "0 24px",
            maxWidth: "896px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          {/* Badge */}
          <div
            style={{
              background: "rgba(255,255,255,0.10)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.20)",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "9999px",
              color: primary,
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              marginBottom: "16px",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: "16px" }}
            >
              verified
            </span>
            Proudly Made in India
          </div>

          {/* H1 */}
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(48px, 8vw, 96px)",
              fontWeight: 900,
              color: onBackground,
              textTransform: "uppercase",
              lineHeight: 1.05,
              margin: 0,
              textShadow: "0 4px 32px rgba(0,0,0,0.8)",
            }}
          >
            The Pinnacle of{" "}
            <br />
            <span style={{ color: primary }}>Artisanal Gelato</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "18px",
              lineHeight: 1.7,
              color: surfaceVariant,
              maxWidth: "672px",
              margin: "0 auto 32px auto",
            }}
          >
            Crafted in small batches using heritage techniques and the finest
            Indian ingredients. Experience dessert redefined.
          </p>

          {/* CTA */}
          <button
            className="btn-lift"
            onClick={() => router.push("/shop")}
            onMouseEnter={() => setHoveredHeroCta(true)}
            onMouseLeave={() => setHoveredHeroCta(false)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px 32px",
              background: primary,
              color: "#0A0A0A",
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              borderRadius: "9999px",
              border: "none",
              cursor: "pointer",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              boxShadow: hoveredHeroCta
                ? "0 8px 32px rgba(201,168,76,0.4)"
                : "0 4px 16px rgba(201,168,76,0.2)",
            }}
          >
            Shop Now
          </button>
        </div>
      </section>

      {/* THE CRAFT STORY / OUR HERITAGE */}
      <section
        className="reveal"
        style={{
          padding: "80px 24px",
          maxWidth: "1440px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "48px",
            alignItems: "center",
          }}
        >
          {/* Image — order 2 on mobile, order 1 on desktop */}
          <div
            style={{
              position: "relative",
              height: "clamp(400px, 50vw, 700px)",
              borderRadius: "8px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.10)",
            }}
            onMouseEnter={() => setImg1Hovered(true)}
            onMouseLeave={() => setImg1Hovered(false)}
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPdVnCAGTGODvskNkJKMcbKdZBOpH7satBnrCTMrIqSulHx1N6igfOmhAZgXgSLXregyRFEgBs7sPevsrqlKtcCdUkYfLD0MphgBS2krk8z3ymAItuI4x007ACo4VxtIjKg2eOvU0hwoAGfj8-qodXegGcehOG6z814dBcUwjxSz34bn2Q-n1feeuIc7iCOS2JuhxYbVO4QsIsuIiL3_hVmfw92rXTB2_TZaieOsnXycgCZAc3wiag3GjaHYLhw-fNbDRIjFBnE853"
              alt="Artisan making ice cream"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: img1Hovered ? "grayscale(0%) opacity(1)" : "grayscale(100%) opacity(0.8)",
                transition: "filter 0.7s ease, opacity 0.7s ease",
              }}
            />
          </div>

          {/* Text content */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              paddingLeft: "clamp(0px, 3vw, 48px)",
            }}
          >
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(32px, 5vw, 56px)",
                fontWeight: 700,
                color: primary,
                textTransform: "uppercase",
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              Our Heritage
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "17px",
                lineHeight: 1.75,
                color: surfaceVariant,
                margin: 0,
              }}
            >
              We believe true luxury lies in the details. Every scoop is a
              testament to generations of culinary tradition, blending ancient
              Indian flavor profiles with modern gelato mastery.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                lineHeight: 1.75,
                color: "rgba(229,226,225,0.70)",
                margin: 0,
              }}
            >
              Sourced directly from local farmers, our saffron, pistachios, and
              mangoes are selected for their uncompromising quality, ensuring a
              taste experience that is both authentic and elevated.
            </p>
            <button
              onClick={() => router.push("/shop")}
              onMouseEnter={() => setHoveredReadStory(true)}
              onMouseLeave={() => setHoveredReadStory(false)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: primary,
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginTop: "16px",
                padding: 0,
                textDecoration: hoveredReadStory ? "underline" : "none",
                transition: "text-decoration 0.2s ease",
              }}
            >
              Read Our Story{" "}
              <span
                className="material-symbols-outlined"
                style={{ fontSize: "16px" }}
              >
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* EDITORIAL PRODUCT SHOWCASE */}
      <section
        id="shop"
        className="reveal"
        style={{
          padding: "80px 24px",
          maxWidth: "1440px",
          margin: "0 auto",
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "48px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(40px, 6vw, 80px)",
                fontWeight: 900,
                color: onBackground,
                textTransform: "uppercase",
                margin: 0,
                lineHeight: 1.0,
              }}
            >
              Curated Collections
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "17px",
                color: surfaceVariant,
                marginTop: "8px",
                marginBottom: 0,
              }}
            >
              Explore our signature seasonal flavors.
            </p>
          </div>
          <button
            onClick={() => router.push("/shop")}
            onMouseEnter={() => setHoveredViewAll(true)}
            onMouseLeave={() => setHoveredViewAll(false)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: primary,
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              padding: 0,
              textDecoration: hoveredViewAll ? "underline" : "none",
            }}
          >
            View All{" "}
            <span
              className="material-symbols-outlined"
              style={{ fontSize: "16px" }}
            >
              arrow_forward
            </span>
          </button>
        </div>

        {/* Product grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "32px",
            alignItems: "start",
          }}
        >
          {/* Product Card 1 — Saffron & Rosewater */}
          <div
            className="card-hover"
            onMouseEnter={() => setHoveredCard1(true)}
            onMouseLeave={() => setHoveredCard1(false)}
            onClick={() =>
              router.push(
                "/product?name=" +
                  encodeURIComponent("Saffron & Rosewater") +
                  "&price=850&img=" +
                  encodeURIComponent(
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuCDG2AAd3HAfvvErpVXcmr2QGWwshtlP1zofUB6p8X8QRVfAr7G3U49X57sBnyJfLLl5mx7XTVYBHN3jQYeZEen-rgMJHtgEfCh_cS4Xk735EImWiAiu33sSMdoEDxFf8FlGT8cnJThOTwyQ_VbkFE-UwS9S-JxeN04if-QRPQ-2NpaIuG4xks9crbQczjQ1xzf1lwhHzEDQEkMUxuA1kTi2U6yVn8fqdy-TAU-MK66xY4R0lKyeI4YJAAc2nfHSlUMoskS-Cu5_HPZ"
                  )
              )
            }
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              border: "1px solid rgba(255,255,255,0.05)",
              padding: "24px",
              borderRadius: "8px",
              background: hoveredCard1 ? surfaceContainerHigh : surface,
              transition: "background 0.3s ease",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                position: "relative",
                height: "400px",
                width: "100%",
                borderRadius: "6px",
                overflow: "hidden",
              }}
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDG2AAd3HAfvvErpVXcmr2QGWwshtlP1zofUB6p8X8QRVfAr7G3U49X57sBnyJfLLl5mx7XTVYBHN3jQYeZEen-rgMJHtgEfCh_cS4Xk735EImWiAiu33sSMdoEDxFf8FlGT8cnJThOTwyQ_VbkFE-UwS9S-JxeN04if-QRPQ-2NpaIuG4xks9crbQczjQ1xzf1lwhHzEDQEkMUxuA1kTi2U6yVn8fqdy-TAU-MK66xY4R0lKyeI4YJAAc2nfHSlUMoskS-Cu5_HPZ"
                alt="Saffron & Rosewater Gelato"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: hoveredCard1 ? "scale(1.05)" : "scale(1)",
                  transition: "transform 0.7s ease",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  background: background,
                  color: onBackground,
                  padding: "4px 12px",
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                  fontWeight: 600,
                  fontFamily: "'Inter', sans-serif",
                  borderRadius: "9999px",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
              >
                Limited
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                paddingTop: "16px",
                borderTop: "1px solid rgba(255,255,255,0.10)",
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "20px",
                    fontWeight: 700,
                    color: primary,
                    textTransform: "uppercase",
                    margin: 0,
                  }}
                >
                  Saffron &amp; Rosewater
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    color: surfaceVariant,
                    marginTop: "4px",
                    marginBottom: 0,
                  }}
                >
                  Infused with Kashmiri Saffron.
                </p>
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: onBackground,
                  whiteSpace: "nowrap",
                  marginLeft: "16px",
                }}
              >
                ₹850
              </span>
            </div>
          </div>

          {/* Product Card 2 — Roasted Pistachio (staggered down on desktop) */}
          <div
            className="card-hover"
            onMouseEnter={() => setHoveredCard2(true)}
            onMouseLeave={() => setHoveredCard2(false)}
            onClick={() =>
              router.push(
                "/product?name=" +
                  encodeURIComponent("Roasted Pistachio") +
                  "&price=750&img=" +
                  encodeURIComponent(
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuDThqhjnDarKSJJJHkA_c8NulbIHU0_ik4pE4Um7fFREooTPjY5pm6SyK-Ap5U6_K1ccmgZer_XC5VnLaGVapOVmLqEhb8lRFAlokslnXjTpJq9kgvHKDZ_756OsRiCV7qYTrxP49TvU5H9Yka86IrKK0oTAr9X74j_-cXpPTBjo0Md6YG_pTZ46Xhgtdcc8MsB3SBu8Y4KZx0BVDrUGfdP0_uDiCd0AeULyeGBwv52-SwPf_EcC7Svb7d6vmrxSkqqPQbXd9MQuA5g"
                  )
              )
            }
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              border: "1px solid rgba(255,255,255,0.05)",
              padding: "24px",
              borderRadius: "8px",
              background: hoveredCard2 ? surfaceContainerHigh : surface,
              transition: "background 0.3s ease",
              cursor: "pointer",
              marginTop: "clamp(0px, 5vw, 96px)",
            }}
          >
            <div
              style={{
                position: "relative",
                height: "400px",
                width: "100%",
                borderRadius: "6px",
                overflow: "hidden",
              }}
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDThqhjnDarKSJJJHkA_c8NulbIHU0_ik4pE4Um7fFREooTPjY5pm6SyK-Ap5U6_K1ccmgZer_XC5VnLaGVapOVmLqEhb8lRFAlokslnXjTpJq9kgvHKDZ_756OsRiCV7qYTrxP49TvU5H9Yka86IrKK0oTAr9X74j_-cXpPTBjo0Md6YG_pTZ46Xhgtdcc8MsB3SBu8Y4KZx0BVDrUGfdP0_uDiCd0AeULyeGBwv52-SwPf_EcC7Svb7d6vmrxSkqqPQbXd9MQuA5g"
                alt="Roasted Pistachio Gelato"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: hoveredCard2 ? "scale(1.05)" : "scale(1)",
                  transition: "transform 0.7s ease",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                paddingTop: "16px",
                borderTop: "1px solid rgba(255,255,255,0.10)",
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "20px",
                    fontWeight: 700,
                    color: primary,
                    textTransform: "uppercase",
                    margin: 0,
                  }}
                >
                  Roasted Pistachio
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    color: surfaceVariant,
                    marginTop: "4px",
                    marginBottom: 0,
                  }}
                >
                  Sourced from Iranian orchards.
                </p>
              </div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: onBackground,
                  whiteSpace: "nowrap",
                  marginLeft: "16px",
                }}
              >
                ₹750
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BANNER CTA */}
      <section
        className="reveal"
        style={{
          padding: "96px 24px",
          background: primary,
          color: "#0A0A0A",
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: "768px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "32px",
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(40px, 7vw, 80px)",
              fontWeight: 900,
              textTransform: "uppercase",
              lineHeight: 1.0,
              margin: 0,
              color: "#0A0A0A",
            }}
          >
            Experience <br /> The Extraordinary
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "17px",
              lineHeight: 1.7,
              maxWidth: "480px",
              margin: "0 auto",
              color: "rgba(10,10,10,0.80)",
            }}
          >
            Join our exclusive tasting club for early access to seasonal
            releases and limited-edition collaborations.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setEmail("");
            }}
            style={{
              width: "100%",
              maxWidth: "448px",
              display: "flex",
              gap: "8px",
            }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              style={{
                flex: 1,
                background: "transparent",
                borderTop: "none",
                borderLeft: "none",
                borderRight: "none",
                borderBottom: "1px solid rgba(10,10,10,0.50)",
                padding: "8px 16px",
                color: "#0A0A0A",
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                outline: "none",
              }}
            />
            <button
              type="submit"
              className="btn-lift"
              onMouseEnter={() => setHoveredSubscribe(true)}
              onMouseLeave={() => setHoveredSubscribe(false)}
              style={{
                padding: "8px 24px",
                background: hoveredSubscribe ? background : "#0A0A0A",
                color: hoveredSubscribe ? primary : primary,
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                borderRadius: "9999px",
                border: "none",
                cursor: "pointer",
                transition: "background 0.3s ease, color 0.3s ease",
                whiteSpace: "nowrap",
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#080808",
          borderTop: "1px solid rgba(255,255,255,0.10)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            maxWidth: "1440px",
            margin: "0 auto",
            padding: "48px 24px",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: primary,
              fontFamily: "'Playfair Display', serif",
              fontSize: "20px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              padding: 0,
            }}
          >
            Scoop &amp; Co.
          </button>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "24px",
            }}
          >
            {footerLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => router.push(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: surfaceVariant,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  padding: 0,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = primary)
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = surfaceVariant)
                }
              >
                {link.label}
              </button>
            ))}
          </div>
          <p
            style={{
              color: surfaceVariant,
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              margin: 0,
              textAlign: "right",
            }}
          >
            © 2024 Scoop &amp; Co. Proudly Made in India.
          </p>
        </div>
      </footer>
    </div>
  );
}