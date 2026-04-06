import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Globe, Package, Users } from "lucide-react";
import { useState, useEffect } from "react";

const stats = [
  { icon: Award, value: 40, suffix: "+", label: "Years of Experience" },
  { icon: Package, value: 500, suffix: "+", label: "Products" },
  { icon: Globe, value: 25, suffix: "+", label: "Countries Served" },
  { icon: Users, value: 1000, suffix: "+", label: "Happy Clients" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.max(1, Math.floor(target / 60));
    const interval = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(interval); }
      else setCount(start);
    }, 30);
    return () => clearInterval(interval);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const StatsCounter = () => (
  <section className="py-16 px-4 bg-gradient-to-r from-crimson-dark via-crimson to-crimson-dark">
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="text-center"
        >
          <stat.icon className="w-10 h-10 text-white/80 mx-auto mb-3" />
          <div className="text-3xl md:text-5xl font-display font-bold text-white">
            <Counter target={stat.value} suffix={stat.suffix} />
          </div>
          <p className="text-white/70 font-body mt-1 text-sm">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default StatsCounter;
