import { Leaf, Users, Star } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Leaf,
    title: "Fresh Ingredients",
    description:
      "We source only the finest, freshest ingredients daily. Every dish is crafted from hand-picked produce, premium meats, and authentic spices to ensure exceptional quality in every bite.",
    detail: "100% Fresh Daily",
    image: "https://images.unsplash.com/photo-1768700469272-1065ada09ba8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBoZXJicyUyMG9yZ2FuaWMlMjBpbmdyZWRpZW50c3xlbnwxfHx8fDE3NzMzNDMyNDF8MA&ixlib=rb-4.1.0&q=80&w=600",
  },
  {
    id: 2,
    icon: Users,
    title: "Family Friendly Dining",
    description:
      "A warm, welcoming atmosphere where every family member feels at home. From intimate candlelit dinners to lively family gatherings, we create memories that last a lifetime.",
    detail: "All Ages Welcome",
    image: "https://images.unsplash.com/photo-1754638498994-a1a7bca32ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZGluaW5nJTIwcm9vbSUyMGFtYmllbnQlMjBjYW5kbGUlMjBsaWdodHxlbnwxfHx8fDE3NzMzNDMyMzZ8MA&ixlib=rb-4.1.0&q=80&w=600",
  },
  {
    id: 3,
    icon: Star,
    title: "Signature Arabian Cuisine",
    description:
      "Our master chefs bring decades of culinary expertise to every plate. Experience the rich tapestry of Arabian flavors, from smoky grills to delicate desserts steeped in tradition.",
    detail: "Award Winning",
    image: "https://images.unsplash.com/photo-1474221379956-afaf88e3d760?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZm9vZCUyMHBsYXRpbmclMjBnb3VybWV0JTIwZGlzaCUyMHRhYmxlfGVufDF8fHx8MTc3MzM0MzIzOHww&ixlib=rb-4.1.0&q=80&w=600",
  },
];

export function WhyDineWithUs() {
  return (
    <section
      className="py-24 px-6"
      style={{ background: "#0F0802" }}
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
            Our Promise
          </p>
          <h2
            className="text-white mb-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              fontWeight: 400,
              lineHeight: 1.1,
            }}
          >
            Why Dine With Us
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#C9A84C" }} />
            <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="group relative overflow-hidden cursor-pointer"
                style={{
                  border: "1px solid rgba(201,168,76,0.12)",
                  background: "#150B04",
                  borderRadius: "2px",
                  transition: "border-color 0.4s ease, transform 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.4)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(201,168,76,0.12)";
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                }}
              >
                {/* Background image with overlay */}
                <div className="relative overflow-hidden" style={{ height: "220px" }}>
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to bottom, rgba(10,5,0,0.4), rgba(10,5,0,0.85))",
                    }}
                  />
                  {/* Icon on image */}
                  <div className="absolute bottom-5 left-6 flex items-center gap-3">
                    <div
                      className="w-10 h-10 flex items-center justify-center"
                      style={{
                        border: "1px solid rgba(201,168,76,0.6)",
                        background: "rgba(201,168,76,0.1)",
                      }}
                    >
                      <Icon size={18} color="#C9A84C" />
                    </div>
                    <span
                      className="tracking-widest uppercase"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "0.6rem",
                        color: "#C9A84C",
                      }}
                    >
                      {feature.detail}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-7">
                  <h3
                    className="text-white mb-4"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.6rem",
                      fontWeight: 500,
                      lineHeight: 1.15,
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "0.83rem",
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.8,
                      fontWeight: 300,
                    }}
                  >
                    {feature.description}
                  </p>

                  {/* Bottom accent line */}
                  <div
                    className="mt-6 h-px w-0 group-hover:w-full transition-all duration-500"
                    style={{ background: "linear-gradient(to right, #C9A84C, transparent)" }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats bar */}
        <div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-0"
          style={{ border: "1px solid rgba(201,168,76,0.15)" }}
        >
          {[
            { number: "15+", label: "Years of Excellence" },
            { number: "120+", label: "Signature Dishes" },
            { number: "50K+", label: "Happy Guests" },
            { number: "4.9★", label: "Average Rating" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center py-8 px-4 text-center"
              style={{
                borderRight: i < 3 ? "1px solid rgba(201,168,76,0.15)" : "none",
              }}
            >
              <span
                className="text-white mb-1"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "2.5rem",
                  fontWeight: 300,
                  color: "#C9A84C",
                  lineHeight: 1,
                }}
              >
                {stat.number}
              </span>
              <span
                className="tracking-widest uppercase"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "0.65rem",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
