"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef, Suspense } from "react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart, totalPrice } = useCart();

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    postalCode: "",
    phone: "",
    newsletter: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [hoveredBtn, setHoveredBtn] = useState(false);

  const shippingCost = totalPrice > 500 ? 0 : 99;
  const orderTotal = totalPrice + shippingCost;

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [id]: type === "checkbox" ? checked : value,
    }));
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Valid email is required.";
    if (!form.firstName.trim()) newErrors.firstName = "First name is required.";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required.";
    if (!form.address.trim()) newErrors.address = "Address is required.";
    if (!form.city.trim()) newErrors.city = "City is required.";
    if (!form.postalCode || !/^\d{6}$/.test(form.postalCode))
      newErrors.postalCode = "Valid 6-digit PIN code is required.";
    if (!form.phone || !/^\d{10}$/.test(form.phone))
      newErrors.phone = "Valid 10-digit phone number is required.";
    return newErrors;
  };

  const handlePayment = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (items.length === 0) {
      router.push("/shop");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: orderTotal }),
      });
      const order = await res.json();

      const options = {
        key: "rzp_test_",
        amount: order.amount,
        currency: "INR",
        name: "Scoop & Co.",
        description: "Order Payment",
        handler: (_resp: unknown) => {
          clearCart();
          router.push("/");
        },
        prefill: {
          email: form.email,
          contact: form.phone,
          name: `${form.firstName} ${form.lastName}`,
        },
        theme: { color: "#c9a96e" },
      };

      if (typeof window !== "undefined" && (window as any).Razorpay) {
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } else {
        clearCart();
        router.push("/");
      }
    } catch {
      clearCart();
      router.push("/");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full bg-transparent border-b ${
      errors[field] ? "border-red-500" : "border-white/20"
    } text-[#e5e2e1] text-sm py-3 px-0 focus:outline-none focus:border-[#c9a96e] transition-colors`;

  const labelClass =
    "block text-xs text-[#e5e2e1]/70 mb-2 uppercase tracking-wider font-medium";

  if (items.length === 0) {
    return (
      <div
        style={{ background: "#131313", color: "#e5e2e1", minHeight: "100vh" }}
        className="flex flex-col items-center justify-center gap-6"
      >
        <p className="text-2xl font-semibold" style={{ color: "#e5e2e1" }}>
          Your cart is empty.
        </p>
        <button
          onClick={() => router.push("/shop")}
          style={{
            background: "#c9a96e",
            color: "#000",
            borderRadius: "9999px",
            padding: "14px 36px",
            fontWeight: 600,
            fontSize: "13px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.transform =
              "scale(1.04)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1)")
          }
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div
      style={{ background: "#131313", color: "#e5e2e1", minHeight: "100vh" }}
      className="flex flex-col antialiased"
    >
      {/* Header */}
      <header
        style={{
          background: "#131313",
          borderBottom: "1px solid rgba(255,255,255,0.10)",
        }}
        className="w-full px-4 md:px-8 py-4 flex justify-between items-center z-50"
      >
        <button
          onClick={() => router.push("/")}
          style={{
            color: "#c9a96e",
            fontSize: "18px",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          Scoop &amp; Co.
        </button>
        <button
          onClick={() => router.push("/shop")}
          style={{
            color: "rgba(229,226,225,0.70)",
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "13px",
            fontWeight: 500,
            letterSpacing: "0.05em",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.color = "#c9a96e")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.color =
              "rgba(229,226,225,0.70)")
          }
        >
          <span className="material-symbols-outlined">arrow_back</span>
          RETURN TO CART
        </button>
      </header>

      {/* Main */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 space-y-12 reveal">
            <div>
              <h1
                style={{
                  color: "#e5e2e1",
                  fontSize: "clamp(28px, 5vw, 42px)",
                  fontWeight: 700,
                  marginBottom: "32px",
                }}
              >
                Checkout
              </h1>

              {/* Contact Information */}
              <section style={{ marginBottom: "48px" }}>
                <div
                  style={{
                    borderBottom: "1px solid rgba(255,255,255,0.10)",
                    paddingBottom: "8px",
                    marginBottom: "24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                  }}
                >
                  <h2
                    style={{
                      color: "#e5e2e1",
                      fontSize: "20px",
                      fontWeight: 600,
                    }}
                  >
                    Contact Information
                  </h2>
                  <span
                    style={{
                      color: "rgba(229,226,225,0.60)",
                      fontSize: "12px",
                    }}
                  >
                    Step 1 of 2
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div>
                    <label className={labelClass} htmlFor="email">
                      Email Address
                    </label>
                    <input
                      className={inputClass("email")}
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <p style={{ color: "#f87171", fontSize: "11px", marginTop: "4px" }}>
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "20px",
                        height: "20px",
                        border: "1px solid rgba(255,255,255,0.30)",
                        borderRadius: "4px",
                        background: "transparent",
                        flexShrink: 0,
                      }}
                    >
                      <input
                        type="checkbox"
                        id="newsletter"
                        checked={form.newsletter}
                        onChange={handleChange}
                        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
                      />
                      {form.newsletter && (
                        <span
                          className="material-symbols-outlined"
                          style={{ color: "#c9a96e", fontSize: "14px" }}
                        >
                          check
                        </span>
                      )}
                    </div>
                    <span style={{ color: "rgba(229,226,225,0.80)", fontSize: "14px" }}>
                      Email me with news and offers
                    </span>
                  </label>
                </div>
              </section>

              {/* Shipping Address */}
              <section>
                <div
                  style={{
                    borderBottom: "1px solid rgba(255,255,255,0.10)",
                    paddingBottom: "8px",
                    marginBottom: "24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                  }}
                >
                  <h2
                    style={{
                      color: "#e5e2e1",
                      fontSize: "20px",
                      fontWeight: 600,
                    }}
                  >
                    Shipping Address
                  </h2>
                  <span
                    style={{
                      color: "rgba(229,226,225,0.60)",
                      fontSize: "12px",
                    }}
                  >
                    Step 2 of 2
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass} htmlFor="firstName">
                      First Name
                    </label>
                    <input
                      className={inputClass("firstName")}
                      id="firstName"
                      type="text"
                      value={form.firstName}
                      onChange={handleChange}
                    />
                    {errors.firstName && (
                      <p style={{ color: "#f87171", fontSize: "11px", marginTop: "4px" }}>
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="lastName">
                      Last Name
                    </label>
                    <input
                      className={inputClass("lastName")}
                      id="lastName"
                      type="text"
                      value={form.lastName}
                      onChange={handleChange}
                    />
                    {errors.lastName && (
                      <p style={{ color: "#f87171", fontSize: "11px", marginTop: "4px" }}>
                        {errors.lastName}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass} htmlFor="address">
                      Address
                    </label>
                    <input
                      className={inputClass("address")}
                      id="address"
                      type="text"
                      value={form.address}
                      onChange={handleChange}
                    />
                    {errors.address && (
                      <p style={{ color: "#f87171", fontSize: "11px", marginTop: "4px" }}>
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass} htmlFor="apartment">
                      Apartment, suite, etc. (optional)
                    </label>
                    <input
                      className={inputClass("apartment")}
                      id="apartment"
                      type="text"
                      value={form.apartment}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="city">
                      City
                    </label>
                    <input
                      className={inputClass("city")}
                      id="city"
                      type="text"
                      value={form.city}
                      onChange={handleChange}
                    />
                    {errors.city && (
                      <p style={{ color: "#f87171", fontSize: "11px", marginTop: "4px" }}>
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="postalCode">
                      Postal Code
                    </label>
                    <input
                      className={inputClass("postalCode")}
                      id="postalCode"
                      type="text"
                      maxLength={6}
                      value={form.postalCode}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        setForm((prev) => ({ ...prev, postalCode: val }));
                        if (errors.postalCode) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.postalCode;
                            return next;
                          });
                        }
                      }}
                    />
                    {errors.postalCode && (
                      <p style={{ color: "#f87171", fontSize: "11px", marginTop: "4px" }}>
                        {errors.postalCode}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass} htmlFor="phone">
                      Phone
                    </label>
                    <input
                      className={inputClass("phone")}
                      id="phone"
                      type="tel"
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        setForm((prev) => ({ ...prev, phone: val }));
                        if (errors.phone) {
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.phone;
                            return next;
                          });
                        }
                      }}
                    />
                    {errors.phone && (
                      <p style={{ color: "#f87171", fontSize: "11px", marginTop: "4px" }}>
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 mt-12 lg:mt-0 reveal">
            <div
              style={{
                background: "#1c1c1c",
                border: "1px solid rgba(255,255,255,0.10)",
                borderRadius: "12px",
                padding: "32px",
                position: "sticky",
                top: "96px",
              }}
            >
              <h2
                style={{
                  color: "#e5e2e1",
                  fontSize: "20px",
                  fontWeight: 600,
                  borderBottom: "1px solid rgba(255,255,255,0.10)",
                  paddingBottom: "16px",
                  marginBottom: "32px",
                }}
              >
                Order Summary
              </h2>

              {/* Products */}
              <div style={{ display: "flex", flexDirection: "column", gap: "24px", marginBottom: "32px" }}>
                {items.length > 0 ? (
                  items.map((item) => (
                    <div
                      key={item.id}
                      style={{ display: "flex", gap: "16px", alignItems: "center" }}
                    >
                      <div
                        style={{
                          width: "80px",
                          height: "80px",
                          background: "#252525",
                          borderRadius: "8px",
                          overflow: "hidden",
                          flexShrink: 0,
                          position: "relative",
                          border: "1px solid rgba(255,255,255,0.05)",
                        }}
                      >
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        )}
                        <div
                          style={{
                            position: "absolute",
                            top: "-8px",
                            right: "-8px",
                            background: "#2a2a2a",
                            color: "#e5e2e1",
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "11px",
                            fontWeight: 600,
                            border: "1px solid rgba(255,255,255,0.10)",
                          }}
                        >
                          {item.quantity}
                        </div>
                      </div>
                      <div style={{ flexGrow: 1 }}>
                        <p
                          style={{
                            color: "#e5e2e1",
                            fontSize: "14px",
                            fontWeight: 600,
                            marginBottom: "4px",
                          }}
                        >
                          {item.name}
                        </p>
                        {(item.color || item.size) && (
                          <p style={{ color: "rgba(229,226,225,0.50)", fontSize: "12px" }}>
                            {item.color || item.size}
                          </p>
                        )}
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <span style={{ color: "#e5e2e1", fontSize: "14px" }}>
                          ₹ {(item.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <>
                    {/* Fallback: Stitch design products */}
                    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                      <div
                        style={{
                          width: "80px",
                          height: "80px",
                          background: "#252525",
                          borderRadius: "8px",
                          overflow: "hidden",
                          flexShrink: 0,
                          position: "relative",
                          border: "1px solid rgba(255,255,255,0.05)",
                        }}
                      >
                        <img
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHempfEtyxGp2-jwkkUAw7VzmRE-Aga2oKHn_DSS-6gUkfR1M8Xu59slvgd1RE7TvzuT6bbpVZDficEoFZJoC4x9BdWjC2mmV_2wR70PC3oFfnI6SJWJ6t8EvxZywlFntCGdiROzi0LTD7_AAaHvVXKO9Q939j3GRNHWMaRDOtEOBcXDMP9ayvWJOympis1Dq3nXiL3ulKWoD8AsJ5q-MgRXSuXMxTMaKJCmwI7FecO13Vpi9T8PXI7gbFXTY7Kmyc71rSTksZzxg1"
                          alt="Artisan Charcoal Vase"
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            top: "-8px",
                            right: "-8px",
                            background: "#2a2a2a",
                            color: "#e5e2e1",
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "11px",
                            fontWeight: 600,
                            border: "1px solid rgba(255,255,255,0.10)",
                          }}
                        >
                          1
                        </div>
                      </div>
                      <div style={{ flexGrow: 1 }}>
                        <p style={{ color: "#e5e2e1", fontSize: "14px", fontWeight: 600, marginBottom: "4px" }}>
                          Artisan Charcoal Vase
                        </p>
                        <p style={{ color: "rgba(229,226,225,0.50)", fontSize: "12px" }}>
                          Matte Finish
                        </p>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <span style={{ color: "#e5e2e1", fontSize: "14px" }}>₹ 4,500</span>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                      <div
                        style={{
                          width: "80px",
                          height: "80px",
                          background: "#252525",
                          borderRadius: "8px",
                          overflow: "hidden",
                          flexShrink: 0,
                          position: "relative",
                          border: "1px solid rgba(255,255,255,0.05)",
                        }}
                      >
                        <img
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCLYNhlSwhZ7ntOFe8tUabhfggMv--i5l-YJ3vAf3pe8lNMF73iyKRvg5kxydjjA-j7lj14Vk4Xo2Nm3eq2cLG41JSBFdxLXdylv93z5CvD98aIoOgzo2Tn0tvy1Lo1MReyGsq8GjkMjMWWzBvNOzPz9Kfap-j_oPF08D_NRWTJcHlZ4GawFS6lz4CFOnrY-8eS2D0fzLz4ShlcKs6hHDzTaJ_Be06MVo29FqQm282lGnoo7cJ7iO_VRV4MXRTAnMSV9l6cTk6D22j"
                          alt="Saffron & Cedar Candle"
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            top: "-8px",
                            right: "-8px",
                            background: "#2a2a2a",
                            color: "#e5e2e1",
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "11px",
                            fontWeight: 600,
                            border: "1px solid rgba(255,255,255,0.10)",
                          }}
                        >
                          2
                        </div>
                      </div>
                      <div style={{ flexGrow: 1 }}>
                        <p style={{ color: "#e5e2e1", fontSize: "14px", fontWeight: 600, marginBottom: "4px" }}>
                          Saffron &amp; Cedar Candle
                        </p>
                        <p style={{ color: "rgba(229,226,225,0.50)", fontSize: "12px" }}>
                          250g
                        </p>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <span style={{ color: "#e5e2e1", fontSize: "14px" }}>₹ 3,200</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Totals */}
              <div
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.10)",
                  paddingTop: "24px",
                  marginBottom: "32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(229,226,225,0.80)", fontSize: "14px" }}>
                    Subtotal
                  </span>
                  <span style={{ color: "rgba(229,226,225,0.80)", fontSize: "14px" }}>
                    {items.length > 0
                      ? `₹ ${totalPrice.toLocaleString("en-IN")}`
                      : "₹ 7,700"}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(229,226,225,0.80)", fontSize: "14px" }}>
                    Shipping
                  </span>
                  <span style={{ color: "#6ee7b7", fontSize: "14px" }}>
                    {items.length > 0 ? (shippingCost === 0 ? "Free" : `₹ ${shippingCost}`) : "Free"}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(255,255,255,0.10)",
                  }}
                >
                  <span style={{ color: "#e5e2e1", fontSize: "20px", fontWeight: 600 }}>
                    Total
                  </span>
                  <div style={{ textAlign: "right" }}>
                    <span
                      style={{
                        color: "rgba(229,226,225,0.50)",
                        fontSize: "11px",
                        marginRight: "8px",
                      }}
                    >
                      INR
                    </span>
                    <span style={{ color: "#c9a96e", fontSize: "20px", fontWeight: 600 }}>
                      {items.length > 0
                        ? `₹ ${orderTotal.toLocaleString("en-IN")}`
                        : "₹ 7,700"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pay Button */}
              <button
                onClick={handlePayment}
                disabled={submitting}
                style={{
                  width: "100%",
                  background: "#c9a96e",
                  color: "#000000",
                  borderRadius: "9999px",
                  padding: "16px 24px",
                  fontWeight: 600,
                  fontSize: "13px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  border: "none",
                  cursor: submitting ? "not-allowed" : "pointer",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "24px",
                  transform: hoveredBtn ? "scale(1.02)" : "scale(1)",
                  transition: "transform 0.2s ease",
                  opacity: submitting ? 0.7 : 1,
                }}
                onMouseEnter={() => setHoveredBtn(true)}
                onMouseLeave={() => setHoveredBtn(false)}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1", fontSize: "18px" }}
                >
                  lock
                </span>
                {submitting ? "Processing..." : "Pay via Razorpay"}
              </button>

              {/* Trust Badges */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "24px",
                  opacity: 0.6,
                  filter: "grayscale(1)",
                  marginBottom: "12px",
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "30px", color: "#e5e2e1" }}>
                  verified_user
                </span>
                <span className="material-symbols-outlined" style={{ fontSize: "30px", color: "#e5e2e1" }}>
                  credit_card
                </span>
                <span className="material-symbols-outlined" style={{ fontSize: "30px", color: "#e5e2e1" }}>
                  account_balance
                </span>
              </div>
              <p
                style={{
                  textAlign: "center",
                  color: "rgba(229,226,225,0.40)",
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                100% Secure Checkout
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          background: "#0f0f0f",
          borderTop: "1px solid rgba(255,255,255,0.10)",
          width: "100%",
          marginTop: "auto",
        }}
      >
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-4 md:px-8 py-10 max-w-7xl mx-auto gap-8">
          <div
            style={{
              color: "#e5e2e1",
              fontSize: "18px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
            }}
          >
            Scoop &amp; Co.
          </div>
          <nav style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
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
                  color: "rgba(229,226,225,0.50)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = "#c9a96e")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color =
                    "rgba(229,226,225,0.50)")
                }
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div style={{ color: "rgba(229,226,225,0.50)", fontSize: "13px" }}>
            © 2024 Scoop &amp; Co. Proudly Made in India.
          </div>
        </div>
      </footer>

      <style>{`
        .is-hidden { opacity: 0; transform: translateY(24px); }
        .visible { opacity: 1; transform: translateY(0); transition: opacity 0.6s ease, transform 0.6s ease; }
      `}</style>
    </div>
  );
}