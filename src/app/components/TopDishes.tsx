import { useState } from "react";

const dishes = [
  {
    id: 1,
    name: "Grilled Lamb Chops",
    category: "Grills",
    description: "Tender lamb chops marinated in aromatic spices, grilled to perfection over open flame.",
    price: "AED 145",
    image: "/Gallery/chicken grill.jpg",
  },
  {
    id: 2,
    name: "Arabian Mezze Platter",
    category: "Arabian",
    description: "A vibrant selection of hummus, baba ganoush, falafel, and freshly baked pita bread.",
    price: "AED 85",
    image: "/Gallery/sample-grill-2.jpg",
  },
  {
    id: 3,
    name: "Butter Chicken Masala",
    category: "Indian",
    description: "Succulent chicken in a rich, creamy tomato-based masala sauce served with naan bread.",
    price: "AED 78",
    image: "/Gallery/sample-3.jpg",
  },
  {
    id: 4,
    name: "Grilled King Prawns",
    category: "Grills",
    description: "Premium king prawns grilled with garlic herb butter, served with saffron rice.",
    price: "AED 130",
    image: "/Gallery/sample1.jpg",
  },
  {
    id: 5,
    name: "Kunafa Royale",
    category: "Dessert",
    description: "Classic Arabic cheese kunafa drizzled with rose water syrup and crushed pistachios.",
    price: "AED 55",
    image: "/Gallery/sample-tea-04.jpg",
  },
];

export function TopDishes() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section
      id="dishes"
      className="py-24 px-6"
      style={{ background: "#0F0802" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className="tracking-[0.4em] uppercase mb-4"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "0.7rem",
              color: "#C9A84C",
            }}
          >
            Chef's Selection
          </p>
          <h2
            className="text-white mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              fontWeight: 400,
              lineHeight: 1.1,
            }}
          >
            Our Signature Dishes
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#C9A84C" }} />
            <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
          </div>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {dishes.map((dish) => (
            <div
              key={dish.id}
              className="relative group cursor-pointer overflow-hidden"
              style={{
                borderRadius: "2px",
                border: hoveredId === dish.id ? "1px solid rgba(201,168,76,0.4)" : "1px solid rgba(255,255,255,0.05)",
                transition: "border-color 0.4s ease",
              }}
              onMouseEnter={() => setHoveredId(dish.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: "280px" }}>
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-400"
                  style={{
                    background: "linear-gradient(to top, rgba(10,5,0,0.95) 0%, rgba(10,5,0,0.3) 60%, transparent 100%)",
                  }}
                />
                {/* Category badge */}
                <span
                  className="absolute top-3 right-3 px-3 py-1 text-xs tracking-widest uppercase"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "0.6rem",
                    background: "rgba(201,168,76,0.2)",
                    border: "1px solid rgba(201,168,76,0.4)",
                    color: "#C9A84C",
                  }}
                >
                  {dish.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5" style={{ background: "#150B04" }}>
                <div className="flex items-start justify-between mb-2">
                  <h3
                    className="text-white flex-1 pr-2"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.2rem",
                      fontWeight: 500,
                      lineHeight: 1.2,
                    }}
                  >
                    {dish.name}
                  </h3>
                  <span
                    className="shrink-0"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.85rem",
                      color: "#C9A84C",
                      fontWeight: 500,
                    }}
                  >
                    {dish.price}
                  </span>
                </div>
                <p
                  className="text-white/50"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "0.78rem",
                    lineHeight: 1.7,
                    fontWeight: 300,
                  }}
                >
                  {dish.description}
                </p>

                {/* Hover underline */}
                <div
                  className="mt-4 h-px transition-all duration-400"
                  style={{
                    background: "#C9A84C",
                    width: hoveredId === dish.id ? "100%" : "0%",
                    opacity: 0.5,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
