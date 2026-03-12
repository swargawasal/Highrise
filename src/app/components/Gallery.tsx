import { useState } from "react";
import { X, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    src: "/Gallery/high rise intro view.jpg",
    alt: "Restaurant Interior",
    span: "col-span-2 row-span-2",
  },
  {
    id: 2,
    src: "/Gallery/cafe front view.jpg",
    alt: "Cafe Exterior",
    span: "",
  },
  {
    id: 3,
    src: "/Gallery/cafe inner view.jpg",
    alt: "Cafe Ambiance",
    span: "",
  },
  {
    id: 4,
    src: "/Gallery/high rise front view.jpg",
    alt: "Restaurant Facade",
    span: "",
  },
  {
    id: 5,
    src: "/Gallery/high rise inner view corner.jpg",
    alt: "Cozy Corner",
    span: "",
  },
  {
    id: 6,
    src: "/Gallery/High rise inner view.jpg",
    alt: "Main Dining Area",
    span: "col-span-2",
  },
  {
    id: 7,
    src: "/Gallery/high rise brand view.jpg",
    alt: "Brand Identity",
    span: "",
  },
  {
    id: 8,
    src: "/Gallery/sample1.jpg",
    alt: "Chef's Special",
    span: "",
  },
];

export function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section
      id="gallery"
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
            Visual Journey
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
            Our Gallery
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="h-px w-16" style={{ background: "linear-gradient(to right, transparent, #C9A84C)" }} />
            <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#C9A84C" }} />
            <div className="h-px w-16" style={{ background: "linear-gradient(to left, transparent, #C9A84C)" }} />
          </div>
        </div>

        {/* Grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px]"
        >
          {galleryImages.map((img) => (
            <div
              key={img.id}
              className={`relative overflow-hidden group cursor-pointer ${img.span}`}
              style={{ borderRadius: "2px" }}
              onClick={() => setLightbox({ src: img.src, alt: img.alt })}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400"
                style={{ background: "rgba(10,5,0,0.55)" }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{
                    border: "1px solid rgba(201,168,76,0.7)",
                    background: "rgba(201,168,76,0.1)",
                  }}
                >
                  <ZoomIn size={20} color="#C9A84C" />
                </div>
              </div>
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-400"
                style={{ background: "rgba(10,5,0,0.8)" }}
              >
                <span
                  className="text-white text-sm"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
                >
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.92)" }}
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={32} />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-w-full max-h-[85vh] object-contain shadow-2xl"
            style={{ borderRadius: "2px" }}
            onClick={(e) => e.stopPropagation()}
          />
          <p
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
            style={{ fontFamily: "'Jost', sans-serif", fontSize: "0.8rem", letterSpacing: "0.15em" }}
          >
            {lightbox.alt}
          </p>
        </div>
      )}
    </section>
  );
}
