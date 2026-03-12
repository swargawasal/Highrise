import { MapPin, Phone, Clock, Mail } from "lucide-react";

export function LocationSection() {
  return (
    <section
      id="location"
      className="py-24 px-6"
      style={{ background: "#F9F3E8" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="tracking-[0.4em] uppercase mb-4"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.7rem",
              color: "#C9A84C",
            }}
          >
            Find Us
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              fontWeight: 400,
              lineHeight: 1.1,
              color: "#1A0E00",
            }}
          >
            Our Location
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#C9A84C" }} />
            <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 overflow-hidden shadow-xl">
          {/* Map */}
          <div className="lg:col-span-3 relative" style={{ minHeight: "450px" }}>
            <iframe
              title="Highrise Restaurant Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.2011!2d55.2708!3d25.2048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbf6a7a4a8e1f6d0!2sDubai%20Mall!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block", minHeight: "450px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact Details */}
          <div
            className="lg:col-span-2 flex flex-col justify-center px-10 py-12"
            style={{ background: "#1A0E00" }}
          >
            <h3
              className="text-white mb-8"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "2rem",
                fontWeight: 400,
                lineHeight: 1.1,
              }}
            >
              Highrise Restaurant & Cafe
            </h3>

            <div className="flex flex-col gap-7">
              {/* Address */}
              <div className="flex gap-4">
                <div
                  className="w-9 h-9 flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    border: "1px solid rgba(201,168,76,0.35)",
                    background: "rgba(201,168,76,0.08)",
                  }}
                >
                  <MapPin size={16} color="#C9A84C" />
                </div>
                <div>
                  <p
                    className="tracking-widest uppercase mb-1"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.6rem",
                      color: "#C9A84C",
                    }}
                  >
                    Address
                  </p>
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.85rem",
                      color: "rgba(255,255,255,0.65)",
                      fontWeight: 300,
                      lineHeight: 1.7,
                    }}
                  >
                    Level 32, Highrise Tower<br />
                    Sheikh Zayed Road<br />
                    Dubai, UAE
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div
                  className="w-9 h-9 flex items-center justify-center shrink-0"
                  style={{
                    border: "1px solid rgba(201,168,76,0.35)",
                    background: "rgba(201,168,76,0.08)",
                  }}
                >
                  <Phone size={16} color="#C9A84C" />
                </div>
                <div>
                  <p
                    className="tracking-widest uppercase mb-1"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.6rem",
                      color: "#C9A84C",
                    }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+97142345678"
                    className="transition-colors duration-300 hover:text-white"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.9rem",
                      color: "rgba(255,255,255,0.65)",
                      fontWeight: 300,
                      textDecoration: "none",
                    }}
                  >
                    +971 4 234 5678
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div
                  className="w-9 h-9 flex items-center justify-center shrink-0"
                  style={{
                    border: "1px solid rgba(201,168,76,0.35)",
                    background: "rgba(201,168,76,0.08)",
                  }}
                >
                  <Clock size={16} color="#C9A84C" />
                </div>
                <div>
                  <p
                    className="tracking-widest uppercase mb-1"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.6rem",
                      color: "#C9A84C",
                    }}
                  >
                    Opening Hours
                  </p>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.85rem",
                      color: "rgba(255,255,255,0.65)",
                      fontWeight: 300,
                      lineHeight: 1.7,
                    }}
                  >
                    <p>Mon – Thu: 12:00 PM – 11:00 PM</p>
                    <p>Fri – Sat: 12:00 PM – 12:00 AM</p>
                    <p>Sunday: 1:00 PM – 10:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div
                  className="w-9 h-9 flex items-center justify-center shrink-0"
                  style={{
                    border: "1px solid rgba(201,168,76,0.35)",
                    background: "rgba(201,168,76,0.08)",
                  }}
                >
                  <Mail size={16} color="#C9A84C" />
                </div>
                <div>
                  <p
                    className="tracking-widest uppercase mb-1"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.6rem",
                      color: "#C9A84C",
                    }}
                  >
                    Email
                  </p>
                  <a
                    href="mailto:hello@highrisecafe.ae"
                    className="transition-colors duration-300 hover:text-white"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.85rem",
                      color: "rgba(255,255,255,0.65)",
                      fontWeight: 300,
                      textDecoration: "none",
                    }}
                  >
                    hello@highrisecafe.ae
                  </a>
                </div>
              </div>
            </div>

            {/* Get Directions */}
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 py-3.5 px-8 text-xs tracking-widest uppercase text-center transition-all duration-300 hover:opacity-90"
              style={{
                fontFamily: "'Jost', sans-serif",
                background: "#C9A84C",
                color: "#0F0802",
                fontWeight: 600,
                textDecoration: "none",
                display: "block",
              }}
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
