import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import VehicleMarquee from "./components/VehicleMarquee";
import Index from "./pages/Index";
import About from "./pages/About";
import Products from "./pages/Products";
import ButylTubes from "./pages/ButylTubes";
import CuringBags from "./pages/CuringBags";
import Flaps from "./pages/Flaps";
import RubberCompound from "./pages/RubberCompound";
import Packaging from "./pages/Packaging";
import Presence from "./pages/Presence";
import Downloads from "./pages/Downloads";
import Enquiry from "./pages/Enquiry";
import Career from "./pages/Career";
import Contact from "./pages/Contact";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/butyl-tubes" element={<ButylTubes />} />
          <Route path="/curing-bags" element={<CuringBags />} />
          <Route path="/flaps" element={<Flaps />} />
          <Route path="/rubber-compound" element={<RubberCompound />} />
          <Route path="/packaging" element={<Packaging />} />
          <Route path="/presence" element={<Presence />} />
          <Route path="/downloads" element={<Downloads />} />
          <Route path="/enquiry" element={<Enquiry />} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <VehicleMarquee />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
