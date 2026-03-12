export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#080401" }}>
      <div
        className="border-b"
        style={{ borderColor: "rgba(201,168,76,0.12)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <span
              className="block tracking-[0.3em] uppercase text-xs mb-1"
              style={{ color: "#C9A84C", fontFamily: "'Jost', sans-serif" }}
            >
              Highrise
            </span>
            <span
              className="block text-white mb-6"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.8rem",
                fontWeight: 600,
                lineHeight: 1.1,
              }}
            >
              Restaurant & Cafe
            </span>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.4)",
                lineHeight: 1.8,
                fontWeight: 300,
              }}
            >
              Fine dining redefined. Experience the pinnacle of Arabian and Indian cuisine with a modern twist, high above the Dubai skyline.
            </p>
            <div className="flex gap-3 mt-6">
              {/* Instagram */}
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  border: "1px solid rgba(201,168,76,0.25)",
                  background: "rgba(201,168,76,0.05)",
                  color: "#C9A84C",
                  borderRadius: "2px",
                }}
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  border: "1px solid rgba(201,168,76,0.25)",
                  background: "rgba(201,168,76,0.05)",
                  color: "#C9A84C",
                  borderRadius: "2px",
                }}
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              {/* TikTok */}
              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  border: "1px solid rgba(201,168,76,0.25)",
                  background: "rgba(201,168,76,0.05)",
                  color: "#C9A84C",
                  borderRadius: "2px",
                }}
                aria-label="TikTok"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="mb-6"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#C9A84C",
              }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Home", href: "#home" },
                { label: "Our Menu", href: "#menu" },
                { label: "Gallery", href: "#gallery" },
                { label: "Reservation", href: "#reservation" },
                { label: "Location", href: "#location" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="group flex items-center gap-2 transition-colors duration-300 text-left"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.83rem",
                      color: "rgba(255,255,255,0.4)",
                      fontWeight: 300,
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#C9A84C")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.4)")}
                  >
                    <span className="w-4 h-px" style={{ background: "#C9A84C", opacity: 0.5 }} />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & CTA */}
          <div>
            <h4
              className="mb-6"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#C9A84C",
              }}
            >
              Opening Hours
            </h4>
            <div className="flex flex-col gap-2 mb-8">
              {[
                { day: "Mon – Thu", time: "12:00 PM – 11:00 PM" },
                { day: "Fri – Sat", time: "12:00 PM – 12:00 AM" },
                { day: "Sunday", time: "1:00 PM – 10:00 PM" },
              ].map((h) => (
                <div
                  key={h.day}
                  className="flex justify-between items-center py-2 border-b"
                  style={{ borderColor: "rgba(201,168,76,0.1)" }}
                >
                  <span
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.78rem",
                      color: "rgba(255,255,255,0.45)",
                      fontWeight: 300,
                    }}
                  >
                    {h.day}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.78rem",
                      color: "rgba(255,255,255,0.65)",
                      fontWeight: 400,
                    }}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => scrollTo("#reservation")}
              className="w-full py-3.5 text-xs tracking-widest uppercase transition-all duration-300 hover:opacity-90"
              style={{
                fontFamily: "'Jost', sans-serif",
                background: "transparent",
                border: "1px solid #C9A84C",
                color: "#C9A84C",
                fontWeight: 500,
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLButtonElement).style.background = "#C9A84C";
                (e.target as HTMLButtonElement).style.color = "#0F0802";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLButtonElement).style.background = "transparent";
                (e.target as HTMLButtonElement).style.color = "#C9A84C";
              }}
            >
              Book a Table
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.72rem",
            color: "rgba(255,255,255,0.25)",
            fontWeight: 300,
          }}
        >
          © 2026 Highrise Restaurant & Cafe. All rights reserved.
        </p>
        <p
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.72rem",
            color: "rgba(255,255,255,0.2)",
            fontWeight: 300,
          }}
        >
          Sheikh Zayed Road, Dubai, UAE
        </p>
      </div>
    </footer>
  );
}
