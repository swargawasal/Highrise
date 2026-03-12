import { useState } from "react";
import { CheckCircle } from "lucide-react";

export function Reservation() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    guests: "",
    date: "",
    time: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", phone: "", guests: "", date: "", time: "" });
    }, 4000);
  };

  const inputStyle: React.CSSProperties = {
    fontFamily: "'Jost', sans-serif",
    fontSize: "0.88rem",
    fontWeight: 300,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(201,168,76,0.2)",
    color: "#ffffff",
    padding: "14px 18px",
    width: "100%",
    outline: "none",
    borderRadius: "2px",
    transition: "border-color 0.3s ease",
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Jost', sans-serif",
    fontSize: "0.65rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#C9A84C",
    display: "block",
    marginBottom: "8px",
  };

  return (
    <section
      id="reservation"
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: "#0F0802" }}
    >
      {/* Decorative element */}
      <div
        className="absolute right-0 top-0 bottom-0 pointer-events-none"
        style={{
          width: "40%",
          backgroundImage: `url("https://images.unsplash.com/photo-1765448856922-b97fce59d270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwa2l0Y2hlbiUyMGNoZWYlMjBjb29raW5nJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MzMzMTExN3ww&ixlib=rb-4.1.0&q=80&w=800")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, #0F0802 0%, rgba(15,8,2,0.6) 100%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-xl">
          {/* Header */}
          <p
            className="tracking-[0.4em] uppercase mb-4"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.7rem",
              color: "#C9A84C",
            }}
          >
            Reservations
          </p>
          <h2
            className="text-white mb-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              fontWeight: 400,
              lineHeight: 1.05,
            }}
          >
            Reserve Your Table
          </h2>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#C9A84C" }} />
          </div>
          <p
            className="mb-10"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.88rem",
              color: "rgba(255,255,255,0.5)",
              lineHeight: 1.8,
              fontWeight: 300,
            }}
          >
            Book your table at Highrise Restaurant & Cafe for an unforgettable dining experience. We'll confirm your reservation within 24 hours.
          </p>

          {/* Success Message */}
          {submitted ? (
            <div
              className="flex flex-col items-center justify-center py-16 text-center"
              style={{
                border: "1px solid rgba(201,168,76,0.3)",
                background: "rgba(201,168,76,0.05)",
              }}
            >
              <CheckCircle size={48} color="#C9A84C" className="mb-4" />
              <h3
                className="text-white mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.8rem",
                  fontWeight: 400,
                }}
              >
                Reservation Received!
              </h3>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "0.85rem",
                  color: "rgba(255,255,255,0.5)",
                  fontWeight: 300,
                }}
              >
                We'll confirm your table within 24 hours. See you soon!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name */}
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
                />
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+971 XX XXX XXXX"
                  required
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
                />
              </div>

              {/* Guests + Date row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>Guests</label>
                  <select
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    required
                    style={{ ...inputStyle, cursor: "pointer" }}
                    onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
                  >
                    <option value="" style={{ background: "#1A0E00" }}>Select guests</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n} style={{ background: "#1A0E00" }}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                    <option value="9+" style={{ background: "#1A0E00" }}>9+ Guests</option>
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split("T")[0]}
                    style={{ ...inputStyle, colorScheme: "dark" }}
                    onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
                  />
                </div>
              </div>

              {/* Time */}
              <div>
                <label style={labelStyle}>Preferred Time</label>
                <select
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                  style={{ ...inputStyle, cursor: "pointer" }}
                  onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(201,168,76,0.2)")}
                >
                  <option value="" style={{ background: "#1A0E00" }}>Select time</option>
                  {[
                    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM",
                    "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
                  ].map((t) => (
                    <option key={t} value={t} style={{ background: "#1A0E00" }}>{t}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="mt-2 py-4 px-10 text-sm tracking-widest uppercase transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  background: "#C9A84C",
                  color: "#0F0802",
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                }}
              >
                Reserve Table
              </button>
            </form>
          )}

          {/* Contact note */}
          <p
            className="mt-6 flex items-center gap-2"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.78rem",
              color: "rgba(255,255,255,0.35)",
              fontWeight: 300,
            }}
          >
            <span style={{ color: "#C9A84C" }}>★</span>
            For large group bookings, call us at{" "}
            <a href="tel:+97142345678" style={{ color: "#C9A84C" }}>+971 4 234 5678</a>
          </p>
        </div>
      </div>
    </section>
  );
}
