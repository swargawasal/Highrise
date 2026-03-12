import { useState } from "react";
import { ChevronRight } from "lucide-react";

const categories = [
  {
    id: "arabian",
    label: "Arabian",
    emoji: "🌙",
    image: "/Gallery/cafe inner view.jpg",
    items: ["Hummus Beiruti", "Fattoush Salad", "Shish Tawook", "Madfoon Lamb", "Ouzi Rice"],
    description: "Authentic Arabian flavors crafted with traditional recipes",
  },
  {
    id: "indian",
    label: "Indian",
    emoji: "🌶️",
    image: "/Gallery/sample-3.jpg",
    items: ["Chicken Biryani", "Butter Chicken", "Dal Makhani", "Garlic Naan", "Paneer Tikka"],
    description: "Rich, aromatic Indian curries and tandoor specialties",
  },
  {
    id: "grills",
    label: "Grills",
    emoji: "🔥",
    image: "/Gallery/chicken grill.jpg",
    items: ["Lamb Chops", "Mixed Grill Platter", "King Prawns", "Beef Tenderloin", "Whole Grilled Fish"],
    description: "Premium cuts and fresh seafood, grilled to perfection",
  },
  {
    id: "beverages",
    label: "Beverages",
    emoji: "☕",
    image: "/Gallery/sample-tea-04.jpg",
    items: ["Arabic Coffee", "Saffron Latte", "Fresh Lemon Mint", "Jallab", "Rose Iced Tea"],
    description: "Refreshing drinks from traditional Arabic coffees to artisan mocktails",
  },
];

export function MenuPreview() {
  const [activeId, setActiveId] = useState<string>("arabian");

  const active = categories.find((c) => c.id === activeId)!;

  return (
    <section
      id="menu"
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
            Explore Our Cuisine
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
            Menu Highlights
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#C9A84C" }} />
            <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveId(cat.id)}
              className="px-8 py-3 text-sm tracking-widest uppercase transition-all duration-300"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.72rem",
                background: activeId === cat.id ? "#C9A84C" : "transparent",
                color: activeId === cat.id ? "#0F0802" : "#1A0E00",
                border: activeId === cat.id ? "1px solid #C9A84C" : "1px solid rgba(26,14,0,0.25)",
                fontWeight: activeId === cat.id ? 600 : 400,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Active Category Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden shadow-2xl" style={{ minHeight: "440px" }}>
          {/* Image */}
          <div className="relative overflow-hidden">
            <img
              key={activeId}
              src={active.image}
              alt={active.label}
              className="w-full h-full object-cover"
              style={{ minHeight: "320px", transition: "opacity 0.4s ease" }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to right, rgba(10,5,0,0.2), transparent)",
              }}
            />
          </div>

          {/* Menu Items */}
          <div
            className="flex flex-col justify-center px-10 py-12"
            style={{ background: "#1A0E00" }}
          >
            <span
              className="tracking-[0.3em] uppercase mb-3"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.65rem",
                color: "#C9A84C",
              }}
            >
              {active.label} Cuisine
            </span>
            <h3
              className="text-white mb-3"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "2.2rem",
                fontWeight: 400,
                lineHeight: 1.1,
              }}
            >
              {active.label} Selections
            </h3>
            <p
              className="mb-8"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "0.85rem",
                color: "rgba(255,255,255,0.5)",
                fontWeight: 300,
                lineHeight: 1.7,
              }}
            >
              {active.description}
            </p>

            <ul className="flex flex-col gap-3 mb-10">
              {active.items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3"
                >
                  <div className="w-1 h-1 rounded-full shrink-0" style={{ background: "#C9A84C" }} />
                  <span
                    className="text-white/75"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: 300,
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <button
              className="flex items-center gap-2 self-start px-8 py-3.5 text-xs tracking-widest uppercase transition-all duration-300 hover:gap-4"
              style={{
                fontFamily: "'Jost', sans-serif",
                background: "#C9A84C",
                color: "#0F0802",
                fontWeight: 500,
              }}
            >
              View Full Menu <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Category Quick Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveId(cat.id)}
              className="relative overflow-hidden group cursor-pointer"
              style={{ height: "140px", borderRadius: "2px" }}
            >
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    activeId === cat.id
                      ? "rgba(201,168,76,0.35)"
                      : "rgba(10,5,0,0.55)",
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl mb-1">{cat.emoji}</span>
                <span
                  className="text-white tracking-widest uppercase"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "0.7rem",
                    fontWeight: 500,
                  }}
                >
                  {cat.label}
                </span>
              </div>
              {activeId === cat.id && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ background: "#C9A84C" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
