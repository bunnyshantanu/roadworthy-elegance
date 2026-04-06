import AnimatedSection from "./AnimatedSection";
import { Shield, Award, Leaf, Clock } from "lucide-react";

const features = [
  { icon: Shield, title: "Premium Quality", desc: "Made from 100% imported Butyl Rubber for superior air retention" },
  { icon: Award, title: "ISO & BIS Certified", desc: "ISO 9001:2008 certified with BIS ISI mark approval" },
  { icon: Clock, title: "40+ Years Experience", desc: "Established in 1985, trusted manufacturer since 1987" },
  { icon: Leaf, title: "Durable & Reliable", desc: "Products tested to withstand the toughest conditions" },
];

const WhyUsSection = () => (
  <section className="py-20 px-4 bg-navy">
    <div className="max-w-7xl mx-auto">
      <AnimatedSection className="text-center mb-14">
        <span className="text-crimson font-body text-sm uppercase tracking-widest">Why Choose Us</span>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-2">The BK Stone Advantage</h2>
        <div className="w-20 h-1 bg-crimson mx-auto mt-4" />
      </AnimatedSection>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <AnimatedSection key={f.title} delay={i * 0.1}>
            <div className="glass-card rounded-xl p-6 text-center hover:-translate-y-2 transition-transform duration-300 group hover:shadow-[0_10px_30px_-10px_hsl(var(--crimson)/0.3)]">
              <div className="w-16 h-16 bg-crimson/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-crimson/20 transition-colors">
                <f.icon className="w-8 h-8 text-crimson" />
              </div>
              <h3 className="text-lg font-display font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-white/60 font-body">{f.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default WhyUsSection;
