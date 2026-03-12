import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TopDishes } from "./components/TopDishes";
import { MenuPreview } from "./components/MenuPreview";
import { WhyDineWithUs } from "./components/WhyDineWithUs";
import { Gallery } from "./components/Gallery";
import { Reservation } from "./components/Reservation";
import { LocationSection } from "./components/LocationSection";
import { Footer } from "./components/Footer";
import { FloatingButtons } from "./components/FloatingButtons";

export default function App() {
  return (
    <div
      style={{
        fontFamily: "'Jost', sans-serif",
        background: "#0F0802",
        overflowX: "hidden",
      }}
    >
      <Navbar />
      <Hero />
      <TopDishes />
      <MenuPreview />
      <WhyDineWithUs />
      <Gallery />
      <Reservation />
      <LocationSection />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
