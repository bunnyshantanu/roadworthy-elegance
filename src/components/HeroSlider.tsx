import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroTubes from "@/assets/hero-tubes.jpg";
import heroCollection from "@/assets/hero-slide-collection.jpg";
import heroFactory from "@/assets/hero-slide-factory.jpg";
import curingHero from "@/assets/curing-bags-hero.jpg";
import otrImage from "@/assets/otrimage.jpg";

const slides = [
  {
    image: heroTubes,
    title: "Premium Butyl Tubes",
    subtitle: "Strong Companion of Your Tyre",
    desc: "Leading manufacturer of high-quality automotive inner tubes since 1985",
    cta: "/products",
  },
  {
    image: otrImage,
    title: "OTR & Heavy Duty Tubes",
    subtitle: "Built for Extreme Conditions",
    desc: "Robust inner tubes for Off-The-Road, Tractor and Truck applications",
    cta: "/butyl-tubes",
  },
  {
    image: heroCollection,
    title: "Complete Range of Inner Tubes",
    subtitle: "500+ Product Sizes Available",
    desc: "From Motorcycle to OTR — every tube for every need",
    cta: "/butyl-tubes",
  },
  {
    image: curingHero,
    title: "Curing Bags & Flaps",
    subtitle: "Precision Engineered Components",
    desc: "High quality curing bags for tyre retreading and protective flaps",
    cta: "/curing-bags",
  },
  {
    image: heroFactory,
    title: "World-Class Manufacturing",
    subtitle: "ISO 9001:2008 & BIS Certified",
    desc: "State-of-the-art production facility in Pithampur, India",
    cta: "/about",
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCurrent((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setCurrent((p) => (p + 1) % slides.length);

  return (
    <div className="relative h-[70vh] md:h-[85vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img src={slides[current].image} alt={slides[current].title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/90 via-navy-dark/60 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl"
            >
              <span className="inline-block px-4 py-1 bg-crimson/20 border border-crimson/40 rounded-full text-crimson-light text-sm font-body mb-4">
                {slides[current].subtitle}
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-4 leading-tight">
                {slides[current].title}
              </h1>
              <p className="text-lg md:text-xl text-white/70 font-body mb-8 max-w-lg">
                {slides[current].desc}
              </p>
              <div className="flex gap-4">
                <Link to={slides[current].cta} className="px-8 py-3 bg-crimson text-white font-semibold rounded-lg hover:bg-crimson-dark transition-all shadow-lg shadow-crimson/30">
                  Explore Products
                </Link>
                <Link to="/enquiry" className="px-8 py-3 border border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all">
                  Get a Quote
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls */}
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/10 backdrop-blur rounded-full hover:bg-crimson/50 transition-all">
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/10 backdrop-blur rounded-full hover:bg-crimson/50 transition-all">
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${i === current ? "bg-crimson w-8" : "bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
