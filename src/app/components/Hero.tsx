const HERO_IMAGE = "/Gallery/high rise intro view.jpg";

export function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Highrise Restaurant Interior"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,5,0,0.78) 0%, rgba(20,10,0,0.60) 50%, rgba(10,5,0,0.78) 100%)",
          }}
        />
        {/* Bottom gradient */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background: "linear-gradient(to bottom, transparent, #0F0802)",
          }}
        />
      </div>

      {/* Decorative gold line */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: "600px",
          height: "600px",
          border: "1px solid rgba(201,168,76,0.1)",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: "800px",
          height: "800px",
          border: "1px solid rgba(201,168,76,0.05)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p
          className="tracking-[0.4em] uppercase mb-6"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "0.75rem",
            color: "#C9A84C",
          }}
        >
          Welcome to Highrise Restaurant & Cafe
        </p>

        <h1
          className="text-white mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(3rem, 8vw, 6.5rem)",
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
          }}
        >
          Delightful Dining
          <br />
          <em style={{ fontStyle: "italic", color: "#D4AF5C" }}>Experience</em>
        </h1>

        {/* Gold divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
          <div className="w-2 h-2 rotate-45" style={{ background: "#C9A84C" }} />
          <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
        </div>

        <p
          className="text-white/70 mb-12 max-w-xl mx-auto"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "1.05rem",
            fontWeight: 300,
            lineHeight: 1.8,
          }}
        >
          A taste of perfection in every dish – fine dining with a modern twist.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* View Menu */}
          <button
            onClick={() => scrollTo("#menu")}
            className="px-10 py-4 text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: "'Jost', sans-serif",
              background: "#C9A84C",
              color: "#0F0802",
              fontWeight: 500,
              minWidth: "180px",
            }}
          >
            View Menu
          </button>

          {/* Book a Table */}
          <button
            onClick={() => scrollTo("#reservation")}
            className="px-10 py-4 text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: "'Jost', sans-serif",
              border: "1px solid rgba(255,255,255,0.5)",
              color: "#ffffff",
              background: "transparent",
              minWidth: "180px",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.borderColor = "#C9A84C";
              (e.target as HTMLButtonElement).style.color = "#C9A84C";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.5)";
              (e.target as HTMLButtonElement).style.color = "#ffffff";
            }}
          >
            Book a Table
          </button>

          {/* WhatsApp */}
          <a
            href="https://api.whatsapp.com/send/?phone=8086661233&text&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-10 py-4 text-sm tracking-widest uppercase transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: "'Jost', sans-serif",
              border: "1px solid rgba(37,211,102,0.5)",
              color: "#25D366",
              background: "rgba(37,211,102,0.05)",
              minWidth: "200px",
              justifyContent: "center",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(37,211,102,0.12)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(37,211,102,0.05)";
            }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Order on WhatsApp
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 animate-bounce">
          <div
            className="w-px h-12"
            style={{ background: "linear-gradient(to bottom, #C9A84C, transparent)" }}
          />
        </div>
      </div>
    </section>
  );
}
