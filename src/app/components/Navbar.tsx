import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reservation", href: "#reservation" },
    { label: "Location", href: "#location" },
  ];

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(15, 8, 2, 0.97)"
          : "linear-gradient(to bottom, rgba(10,5,0,0.85), transparent)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.2)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => scrollTo("#home")} className="flex flex-col items-start group">
          <span
            className="tracking-[0.3em] uppercase text-xs transition-colors duration-300"
            style={{ color: "#C9A84C", fontFamily: "'Jost', sans-serif" }}
          >
            Highrise
          </span>
          <span
            className="text-white tracking-wide transition-colors duration-300"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 600, lineHeight: 1.1 }}
          >
            Restaurant & Cafe
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => scrollTo(link.href)}
                className="text-white/80 hover:text-white text-sm tracking-widest uppercase transition-all duration-300 relative group"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 400, fontSize: "0.75rem" }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                  style={{ background: "#C9A84C" }}
                />
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => scrollTo("#reservation")}
          className="hidden md:block px-6 py-2.5 text-xs tracking-widest uppercase transition-all duration-300 hover:scale-105"
          style={{
            fontFamily: "'Jost', sans-serif",
            border: "1px solid #C9A84C",
            color: "#C9A84C",
            background: "transparent",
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
          Reserve a Table
        </button>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-1"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-400"
        style={{
          maxHeight: isOpen ? "400px" : "0",
          background: "rgba(10,5,0,0.98)",
        }}
      >
        <div className="px-6 pb-6 pt-2 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-left text-white/80 hover:text-white text-sm tracking-widest uppercase py-2 border-b transition-colors duration-300"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.75rem",
                borderColor: "rgba(201,168,76,0.15)",
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#reservation")}
            className="mt-2 py-3 text-xs tracking-widest uppercase"
            style={{
              fontFamily: "'Jost', sans-serif",
              border: "1px solid #C9A84C",
              color: "#C9A84C",
              background: "transparent",
            }}
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </nav>
  );
}
