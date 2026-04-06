import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Truck, Tractor, Car, Bike, Zap, CircleDot } from "lucide-react";

import tubeOtr from "@/assets/otrimage.jpg";
import tubeTractor from "@/assets/tube-tractor.jpg";
import tubeTruck from "@/assets/tube-truck.jpg";
import tubePassenger from "@/assets/tube-passenger.jpg";
import tubeMotorcycle from "@/assets/tube-motorcycle.jpg";
import tubeScooter from "@/assets/tube-scooter.jpg";
import tubeErickshaw from "@/assets/tube-erickshaw.jpg";
import tubeThreewheeler from "@/assets/tube-threewheeler.jpg";
import tubeAdv from "@/assets/tube-adv.jpg";
import tubeLcv from "@/assets/tube-lcv.jpg";
import curingBags from "@/assets/curing-bags.jpg";
import flaps from "@/assets/flaps.jpg";
import rubberCompound from "@/assets/rubber-compound.jpg";

const categories = [
  { name: "OTR Tubes", image: tubeOtr, icon: Truck, href: "/butyl-tubes" },
  { name: "Tractor Tubes", image: tubeTractor, icon: Tractor, href: "/butyl-tubes" },
  { name: "Truck/Bus Tubes", image: tubeTruck, icon: Truck, href: "/butyl-tubes" },
  { name: "Passenger Tubes", image: tubePassenger, icon: Car, href: "/butyl-tubes" },
  { name: "Motorcycle Tubes", image: tubeMotorcycle, icon: Bike, href: "/butyl-tubes" },
  { name: "Scooter Tubes", image: tubeScooter, icon: Bike, href: "/butyl-tubes" },
  { name: "E-Rickshaw Tubes", image: tubeErickshaw, icon: Zap, href: "/butyl-tubes" },
  { name: "Three Wheeler Tubes", image: tubeThreewheeler, icon: CircleDot, href: "/butyl-tubes" },
  { name: "ADV Tubes", image: tubeAdv, icon: CircleDot, href: "/butyl-tubes" },
  { name: "LCV Tubes", image: tubeLcv, icon: Car, href: "/butyl-tubes" },
  { name: "Curing Bags", image: curingBags, icon: CircleDot, href: "/curing-bags" },
  { name: "Flaps", image: flaps, icon: CircleDot, href: "/flaps" },
  { name: "Rubber Compound", image: rubberCompound, icon: CircleDot, href: "/rubber-compound" },
];

const ProductsSection = () => (
  <section className="py-20 px-4 bg-navy-dark">
    <div className="max-w-7xl mx-auto">
      <AnimatedSection className="text-center mb-16">
        <span className="text-crimson font-body text-sm uppercase tracking-widest">Our Products</span>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-2">Premium Inner Tubes & Components</h2>
        <div className="w-20 h-1 bg-crimson mx-auto mt-4" />
      </AnimatedSection>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <AnimatedSection key={cat.name} delay={i * 0.05}>
            <Link to={cat.href}>
              <motion.div
                whileHover={{ y: -12, scale: 1.02 }}
                className="group glass-card rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0_15px_40px_-10px_hsl(var(--crimson)/0.4)]"
              >
                <div className="relative h-40 md:h-48 overflow-hidden">
                  <img src={cat.image} alt={cat.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 p-2 bg-crimson/80 rounded-lg">
                    <cat.icon className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-sm md:text-base font-display font-semibold text-white group-hover:text-crimson transition-colors">
                    {cat.name}
                  </h3>
                </div>
              </motion.div>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ProductsSection;
