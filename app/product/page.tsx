"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef, Suspense } from "react";

function ProductContent() {
  const router = useRouter();
  const { addItem } = useCart();

  const { useSearchParams } = require("next/navigation");
  const searchParams = useSearchParams();
  const paramImg = searchParams.get("img") ? decodeURIComponent(searchParams.get("img")!) : null;
  const paramName = searchParams.get("name") ? decodeURIComponent(searchParams.get("name")!) : null;
  const paramPrice = searchParams.get("price") ? Number(searchParams.get("price")) : null;

  const displayImg = paramImg ?? "https://lh3.googleusercontent.com/aida-public/AB6AXuCDG2AAd3HAfvvErpVXcmr2QGWwshtlP1zofUB6p8X8QRVfAr7G3U49X57sBnyJfLLl5mx7XTVYBHN3jQYeZEen-rgMJHtgEfCh_cS4Xk735EImWiAiu33sSMdoEDxFf8FlGT8cnJThOTwyQ_VbkFE-UwS9S-JxeN04if-QRPQ-2NpaIuG4xks9crbQczjQ1xzf1lwhHzEDQEkMUxuA1kTi2U6yVn8fqdy-TAU-MK66xY4R0lKyeI4YJAAc2nfHSlUMoskS-Cu5_HPZ";
  const displayName = paramName ?? "Alphonso Mango";
  const displayPrice = paramPrice ?? 850;

  const img1 = "https://lh3.googleusercontent.com/aida-public/AB6AXuCDG2AAd3HAfvvErpVXcmr2QGWwshtlP1zofUB6p8X8QRVfAr7G3U49X57sBnyJfLLl5mx7XTVYBHN3jQYeZEen-rgMJHtgEfCh_cS4Xk735EImWiAiu33sSMdoEDxFf8FlGT8cnJThOTwyQ_VbkFE-UwS9S-JxeN04if-QRPQ-2NpaIuG4xks9crbQczjQ1xzf1lwhHzEDQEkMUxuA1kTi2U6yVn8fqdy-TAU-MK66xY4R0lKyeI4YJAAc2nfHSlUMoskS-Cu5_HPZ";
  const img2 = "https://lh3.googleusercontent.com/aida-public/AB6AXuC8cvB1CPzqcB4O8cJoKWCVCd5t3qNCZyF8VE0QKIHyZtOmbwki8vhJsASTQD6LcGs_bv9SV3nDYPBrh5ey-8KJQYxO4tZm4mG2YBkgKcP_3i_xcfiQRaOfeIhlR3g08ItIQfqHtoRxJ2asWFZDJJT0OKWUmNgkdJ77PMGatn25b1J-VK8chN0rNpLGjtJshMqBHUCjCIlL7bGW3c205H7Yw2hEMsiEp6-m6vEWIjALQcIq3ZZrWtFBvBGEX9qHriMbg0A9GhUAmlgJ";
  const img3 = "https://lh3.googleusercontent.com/aida-public/AB6AXuAZQC5g37mrAfqDBysmRJ_OZwuWGyYaUoKl2_ziWyvOJb9dR8PP0nOnS8SjeLrHldxMWwagM62etUcyduchhVqRxuYFJigFEs__9LWZs8whwvNfPqGDgX6ixA3x4Aj6EXYnqESSvRkV6HDnjT0bVa1fN7v9D66Ije8k7dKbAYxXZ6jmAogQDdNR3uBXbu-FLaeNm1iI6TctBBz39C-bDrJi8UZAozQ6zIaV5x79OA_Qlxx4xDrreUEs-FyEicDT8FTgcMerNkYABvqW";

  const hasDefaultImages = !paramImg;
  const thumbnails = hasDefaultImages ? [img1, img2, img3] : [displayImg];

  const [activeThumb, setActiveThumb] = useState(0);
  const [mainImg, setMainImg] = useState(displayImg);
  const [selectedSize, setSelectedSize] = useState("500ml");
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [ingredientsOpen, setIngredientsOpen] = useState(false);
  const [shippingOpen, setShippingOpen] = useState(false);

  useEffect(() => {
    setMainImg(displayImg);
  }, [displayImg]);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0";
    document.head.appendChild(link);

    const razorpay = document.createElement("script");
    razorpay.src = "https://checkout.razorpay.com/v1/checkout.js";
    document.body.appendChild(razorpay);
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

  const handleThumbClick = (idx: number) => {
    setActiveThumb(idx);
    setMainImg(thumbnails[idx]);
  };

  const handleAddToCart = () => {
    addItem({
      id: "product-alphonso-mango",
      name: displayName,
      price: displayPrice,
      quantity: qty,
      size: selectedSize,
      image: displayImg,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const handleBuyNow = () => {
    addItem({
      id: "product-alphonso-mango",
      name: displayName,
      price: displayPrice,
      quantity: qty,
      size: selectedSize,
      image: displayImg,
    });
    router.push("/checkout");
  };

  const mrp = 1100;
  const displayMrp = paramPrice ? Math.round(paramPrice * 1.29) : mrp;

  return (
    <div
      style={{
        backgroundColor: "#0A0A0A",
        color: "#E8E0D8",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <style>{`
        .is-hidden { opacity: 0; transform: translateY(32px); transition: opacity 0.6s cubic-bezier(0.4,0,0.2,1), transform 0.6s cubic-bezier(0.4,0,0.2,1); }
        .visible { opacity: 1; transform: translateY(0); }
        .btn-lift:hover { transform: scale(1.02); box-shadow: 0 8px 30px rgba(255,181,157,0.25); }
        .btn-lift:active { transform: scale(0.98); }
        .card-hover { transition: transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1); }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.5); }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .main-img-hover img { transition: transform 0.6s cubic-bezier(0.4,0,0.2,1); }
        .main-img-hover:hover img { transform: scale(1.05); }
        @media (max-width: 768px) {
          .product-grid { flex-direction: column; }
          .gallery-col { width: 100%; }
          .info-col { width: 100%; }
          .review-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* TopNavBar */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "rgba(10,10,10,0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1440px",
          margin: "0 auto",
          width: "100%",
          boxSizing: "border-box",
          transition: "all 0.3s",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#FFB59D",
              fontSize: "20px",
              fontWeight: "700",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              transition: "transform 0.2s",
              padding: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Scoop &amp; Co.
          </button>
          <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
            <button
              onClick={() => router.push("/shop")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#FFB59D",
                fontWeight: "700",
                borderBottom: "2px solid #FFB59D",
                paddingBottom: "4px",
                fontSize: "14px",
              }}
            >
              Shop
            </button>
            {["Artisans", "Story", "Journal"].map((item) => (
              <button
                key={item}
                onClick={() => router.push("/")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "rgba(232,224,216,0.7)",
                  fontSize: "14px",
                  transition: "transform 0.2s, color 0.2s",
                  padding: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.color = "#FFB59D";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.color = "rgba(232,224,216,0.7)";
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            aria-label="Search"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#E8E0D8",
              display: "flex",
              alignItems: "center",
              transition: "transform 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.color = "#FFB59D";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.color = "#E8E0D8";
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>search</span>
          </button>
          <button
            aria-label="Shopping bag"
            onClick={() => router.push("/checkout")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#E8E0D8",
              display: "flex",
              alignItems: "center",
              position: "relative",
              transition: "transform 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.color = "#FFB59D";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.color = "#E8E0D8";
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>shopping_bag</span>
            <span
              style={{
                position: "absolute",
                top: "-4px",
                right: "-4px",
                background: "#FFB59D",
                color: "#0A0A0A",
                fontSize: "10px",
                fontWeight: "700",
                padding: "2px 5px",
                borderRadius: "9999px",
                lineHeight: 1,
              }}
            >
              2
            </span>
          </button>
          <button
            aria-label="Profile"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#E8E0D8",
              display: "flex",
              alignItems: "center",
              transition: "transform 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.color = "#FFB59D";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.color = "#E8E0D8";
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>person</span>
          </button>
        </div>
      </nav>

      {/* Main Product Section */}
      <main
        className="product-grid reveal"
        style={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "row",
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "100px 24px",
          gap: "64px",
          width: "100%",
          boxSizing: "border-box",
          flexWrap: "wrap",
        }}
      >
        {/* Image Gallery (Left) */}
        <section
          className="gallery-col"
          style={{
            width: "58%",
            display: "flex",
            flexDirection: "row",
            gap: "16px",
            minWidth: "280px",
            flex: "1 1 400px",
          }}
        >
          {/* Thumbnail Strip — only show if multiple images */}
          {thumbnails.length > 1 && (
            <div
              className="hide-scrollbar"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                overflowY: "auto",
                width: "96px",
                flexShrink: 0,
              }}
            >
              {thumbnails.map((src, idx) => (
                <button
                  key={idx}
                  onClick={() => handleThumbClick(idx)}
                  style={{
                    width: "96px",
                    height: "128px",
                    borderRadius: "8px",
                    overflow: "hidden",
                    border: activeThumb === idx ? "2px solid #FFB59D" : "1px solid rgba(255,255,255,0.1)",
                    opacity: activeThumb === idx ? 1 : 0.7,
                    cursor: "pointer",
                    padding: 0,
                    position: "relative",
                    flexShrink: 0,
                    transition: "all 0.2s",
                    background: "none",
                  }}
                  onMouseEnter={(e) => { if (activeThumb !== idx) e.currentTarget.style.opacity = "1"; }}
                  onMouseLeave={(e) => { if (activeThumb !== idx) e.currentTarget.style.opacity = "0.7"; }}
                >
                  <img
                    src={src}
                    alt={`Thumbnail ${idx + 1}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: activeThumb === idx ? "transparent" : "rgba(0,0,0,0.2)",
                      transition: "background 0.2s",
                    }}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Main Image */}
          <div
            className="main-img-hover"
            style={{
              flex: 1,
              borderRadius: "12px",
              overflow: "hidden",
              position: "relative",
              backgroundColor: "#1A1A1A",
              border: "1px solid rgba(255,255,255,0.1)",
              minHeight: "500px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={mainImg}
              alt={displayName}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                position: "absolute",
                inset: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%, transparent 100%)",
                pointerEvents: "none",
              }}
            />
          </div>
        </section>

        {/* Product Info (Right) */}
        <section
          className="info-col"
          style={{
            flex: "1 1 300px",
            display: "flex",
            flexDirection: "column",
            paddingTop: 0,
          }}
        >
          <div style={{ marginBottom: "24px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "4px 12px",
                borderRadius: "9999px",
                background: "#1A1A1A",
                border: "1px solid rgba(255,181,157,0.3)",
                color: "#FFB59D",
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "16px",
                boxShadow: "0 0 15px rgba(255,181,157,0.1)",
              }}
            >
              Limited Reserve
            </span>
            <h1
              style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                fontWeight: "700",
                color: "#E8E0D8",
                lineHeight: 1,
                marginBottom: "12px",
                margin: "0 0 8px 0",
              }}
            >
              {displayName}
            </h1>
            <p
              style={{
                fontSize: "15px",
                color: "rgba(232,224,216,0.6)",
                marginBottom: "16px",
                lineHeight: 1.6,
              }}
            >
              Hand-churned with organic Alphonso mangoes sourced directly from Ratnagiri farms. A rich, creamy testament to traditional Indian artisanship.
            </p>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "12px" }}>
              <span style={{ fontSize: "28px", fontWeight: "700", color: "#6BCB77", lineHeight: 1 }}>
                ₹{displayPrice}
              </span>
              <span
                style={{
                  fontSize: "15px",
                  color: "rgba(232,224,216,0.5)",
                  textDecoration: "line-through",
                  marginBottom: "2px",
                }}
              >
                ₹{displayMrp}
              </span>
            </div>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.1)", margin: "24px 0" }} />

          {/* Size Selector */}
          <div style={{ marginBottom: "32px" }}>
            <h3
              style={{
                fontSize: "12px",
                color: "#E8E0D8",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                marginBottom: "12px",
                fontWeight: "600",
              }}
            >
              Size
            </h3>
            <div style={{ display: "flex", gap: "12px" }}>
              {["500ml", "1 Liter"].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    padding: "12px 24px",
                    borderRadius: "9999px",
                    border: selectedSize === size ? "2px solid #FFB59D" : "1px solid rgba(255,255,255,0.1)",
                    background: selectedSize === size ? "#1A1A1A" : "transparent",
                    color: selectedSize === size ? "#FFB59D" : "rgba(232,224,216,0.5)",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    if (selectedSize !== size) {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
                      e.currentTarget.style.color = "#E8E0D8";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedSize !== size) {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                      e.currentTarget.style.color = "rgba(232,224,216,0.5)";
                    }
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <h3
                style={{
                  fontSize: "12px",
                  color: "#E8E0D8",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                  width: "64px",
                  fontWeight: "600",
                }}
              >
                Qty
              </h3>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "9999px",
                  padding: "4px 8px",
                  background: "#1A1A1A",
                  gap: "4px",
                }}
              >
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{
                    width: "32px",
                    height: "32px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#E8E0D8",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FFB59D")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#E8E0D8")}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>remove</span>
                </button>
                <span
                  style={{
                    width: "32px",
                    textAlign: "center",
                    fontSize: "15px",
                    color: "#E8E0D8",
                  }}
                >
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  style={{
                    width: "32px",
                    height: "32px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#E8E0D8",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FFB59D")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#E8E0D8")}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>add</span>
                </button>
              </div>
            </div>

            <div style={{ display: "flex", gap: "16px", marginTop: "16px", flexWrap: "wrap" }}>
              <button
                onClick={handleAddToCart}
                className="btn-lift"
                style={{
                  flex: 1,
                  background: "#1A1A1A",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#E8E0D8",
                  fontSize: "14px",
                  fontWeight: "500",
                  padding: "16px 24px",
                  borderRadius: "9999px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
                  minWidth: "140px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#2A2A2A";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#1A1A1A";
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "20px" }}>shopping_bag</span>
                {addedToCart ? "Added to Cart ✓" : "Add to Cart"}
              </button>
              <button
                onClick={handleBuyNow}
                className="btn-lift"
                style={{
                  flex: 1,
                  background: "#FFB59D",
                  border: "none",
                  color: "#0A0A0A",
                  fontSize: "14px",
                  fontWeight: "600",
                  padding: "16px 24px",
                  borderRadius: "9999px",
                  cursor: "pointer",
                  transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
                  boxShadow: "0 0 20px rgba(255,181,157,0.2)",
                  minWidth: "120px",
                }}
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Accordion Details */}
          <div style={{ marginTop: "32px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            <button
              onClick={() => setIngredientsOpen((v) => !v)}
              style={{
                width: "100%",
                padding: "16px 0",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "none",
                border: "none",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                cursor: "pointer",
                color: "#E8E0D8",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FFB59D")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#E8E0D8")}
            >
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Ingredients
              </span>
              <span className="material-symbols-outlined" style={{ fontSize: "20px", color: "rgba(232,224,216,0.5)" }}>
                {ingredientsOpen ? "remove" : "add"}
              </span>
            </button>
            {ingredientsOpen && (
              <div style={{ padding: "12px 0 16px", color: "rgba(232,224,216,0.6)", fontSize: "14px", lineHeight: 1.6 }}>
                Organic Alphonso Mango Pulp, Fresh Cream, Whole Milk, Sugar, Natural Saffron, Cardamom.
              </div>
            )}
            <button
              onClick={() => setShippingOpen((v) => !v)}
              style={{
                width: "100%",
                padding: "16px 0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "none",
                border: "none",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                cursor: "pointer",
                color: "#E8E0D8",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FFB59D")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#E8E0D8")}
            >
              <span style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Shipping
              </span>
              <span className="material-symbols-outlined" style={{ fontSize: "20px", color: "rgba(232,224,216,0.5)" }}>
                {shippingOpen ? "remove" : "add"}
              </span>
            </button>
            {shippingOpen && (
              <div style={{ padding: "12px 0 16px", color: "rgba(232,224,216,0.6)", fontSize: "14px", lineHeight: 1.6 }}>
                Ships in temperature-controlled packaging within 24 hours. Free delivery on orders above ₹999.
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Reviews Section */}
      <section
        className="reveal"
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "64px 24px",
          width: "100%",
          boxSizing: "border-box",
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "40px",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: "700",
              color: "#E8E0D8",
            }}
          >
            Artisan Reviews
          </h2>
          <button
            onClick={() => router.push("/shop")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#FFB59D",
              fontSize: "14px",
              textDecoration: "underline",
              textDecorationColor: "rgba(255,181,157,0.5)",
              textUnderlineOffset: "4px",
            }}
          >
            View All
          </button>
        </div>
        <div
          className="review-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
          }}
        >
          {/* Review 1 */}
          <div
            className="card-hover"
            style={{
              background: "#1E1E1E",
              padding: "32px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.05)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", gap: "4px", color: "#FFB59D" }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <span
                  key={s}
                  className="material-symbols-outlined"
                  style={{ fontSize: "20px", fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              ))}
            </div>
            <p style={{ fontSize: "15px", color: "rgba(232,224,216,0.6)", lineHeight: 1.6, flex: 1 }}>
              "The texture is unlike anything I've bought in a store. You can actually taste the real mango chunks. Absolutely worth the premium."
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                paddingTop: "16px",
                borderTop: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#2A2A2A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#E8E0D8",
                  flexShrink: 0,
                }}
              >
                A.R.
              </div>
              <div>
                <p style={{ fontSize: "13px", fontWeight: "600", color: "#E8E0D8" }}>Aisha R.</p>
                <p style={{ fontSize: "12px", color: "rgba(232,224,216,0.5)" }}>Verified Buyer</p>
              </div>
            </div>
          </div>

          {/* Review 2 */}
          <div
            className="card-hover"
            style={{
              background: "#1E1E1E",
              padding: "32px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.05)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", gap: "4px", color: "#FFB59D" }}>
              {[1, 2, 3, 4, 5].map((s) => (
                <span
                  key={s}
                  className="material-symbols-outlined"
                  style={{ fontSize: "20px", fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              ))}
            </div>
            <p style={{ fontSize: "15px", color: "rgba(232,224,216,0.6)", lineHeight: 1.6, flex: 1 }}>
              "Decadent and rich. The packaging itself feels like a luxury gift. A perfect centerpiece for our dinner party dessert."
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                paddingTop: "16px",
                borderTop: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#2A2A2A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#E8E0D8",
                  flexShrink: 0,
                }}
              >
                K.M.
              </div>
              <div>
                <p style={{ fontSize: "13px", fontWeight: "600", color: "#E8E0D8" }}>Karan M.</p>
                <p style={{ fontSize: "12px", color: "rgba(232,224,216,0.5)" }}>Verified Buyer</p>
              </div>
            </div>
          </div>

          {/* Review 3 */}
          <div
            className="card-hover"
            style={{
              background: "#1E1E1E",
              padding: "32px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.05)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", gap: "4px" }}>
              {[1, 2, 3, 4].map((s) => (
                <span
                  key={s}
                  className="material-symbols-outlined"
                  style={{ fontSize: "20px", fontVariationSettings: "'FILL' 1", color: "#FFB59D" }}
                >
                  star
                </span>
              ))}
              <span
                className="material-symbols-outlined"
                style={{ fontSize: "20px", color: "rgba(232,224,216,0.3)" }}
              >
                star
              </span>
            </div>
            <p style={{ fontSize: "15px", color: "rgba(232,224,216,0.6)", lineHeight: 1.6, flex: 1 }}>
              "Really delicious, though slightly sweeter than I expected. The saffron notes are beautiful."
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                paddingTop: "16px",
                borderTop: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#2A2A2A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#E8E0D8",
                  flexShrink: 0,
                }}
              >
                S.D.
              </div>
              <div>
                <p style={{ fontSize: "13px", fontWeight: "600", color: "#E8E0D8" }}>Sneha D.</p>
                <p style={{ fontSize: "12px", color: "rgba(232,224,216,0.5)" }}>Verified Buyer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#080808",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            maxWidth: "1440px",
            margin: "0 auto",
            padding: "48px 24px",
            gap: "32px",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "18px",
              fontWeight: "700",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#E8E0D8",
              opacity: 0.8,
              transition: "opacity 0.2s",
              padding: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
          >
            Scoop &amp; Co.
          </button>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
            {[
              { label: "Privacy Policy", path: "/" },
              { label: "Terms of Service", path: "/" },
              { label: "Shipping", path: "/" },
              { label: "Contact", path: "/" },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => router.push(link.path)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "rgba(232,224,216,0.5)",
                  fontSize: "14px",
                  transition: "color 0.2s",
                  padding: 0,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FFB59D")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(232,224,216,0.5)")}
              >
                {link.label}
              </button>
            ))}
          </div>
          <p style={{ fontSize: "13px", color: "rgba(232,224,216,0.3)" }}>
            © 2024 Scoop &amp; Co. Proudly Made in India.
          </p>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: "rgba(10,10,10,0.95)",
          backdropFilter: "blur(12px)",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 40,
          gap: "16px",
        }}
        className="md:hidden"
      >
        <span style={{ fontSize: "20px", fontWeight: "700", color: "#6BCB77" }}>₹{displayPrice}</span>
        <button
          onClick={handleBuyNow}
          className="btn-lift"
          style={{
            flex: 1,
            maxWidth: "200px",
            background: "#FFB59D",
            border: "none",
            color: "#0A0A0A",
            fontSize: "14px",
            fontWeight: "600",
            padding: "14px 24px",
            borderRadius: "9999px",
            cursor: "pointer",
            transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
            boxShadow: "0 0 20px rgba(255,181,157,0.3)",
          }}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0A0A0A" }} />}>
      <ProductContent />
    </Suspense>
  );
}