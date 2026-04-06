import Breadcrumb from "@/components/Breadcrumb";
import AnimatedSection from "@/components/AnimatedSection";
import curingBags from "@/assets/curing-bags.jpg";

const rows = [
  ["1","8.3-32","TR 0501 (80 Dia)","10","10"],
  ["2","16.9 - 28","TR 0501 (80 Dia)","6","6"],
  ["3","13.6 - 28","TR 0501 (80 Dia)","6","6"],
  ["4","12.4 - 28","TR 0501 (80 Dia)","6","6"],
  ["5","14.00- 24/25","TR 0501 (80 Dia)","5","5"],
  ["6","9.5-24","TR 0501 (80 Dia)","8","8"],
  ["7","10.00 - 20","TR 0501 (80 Dia)","6","6"],
  ["8","9.00 - 20","TR 0501 (80 Dia)","8","8"],
  ["9","8.25 - 20","TR 0501 (80 Dia)","10","10"],
  ["10","9.00 - 16","TR 0501 (80 Dia)","12","12"],
  ["11","7.50 - 16","TR 0501 (80 Dia)","16","16"],
  ["12","6.00 - 16","TR 0501 (80 Dia)","20","20"],
  ["13","670/7.00 - 15","TR 0501 (80 Dia)","16","16"],
  ["14","5.90 - 15","TR 0501 (80 Dia)","20","20"],
  ["15","5.20 - 14","TR 0501 (80 Dia)","30","30"],
];

const CuringBags = () => (
  <>
    <Breadcrumb title="Curing Bags" items={[{ label: "Products", href: "/products" }, { label: "Curing Bags" }]} />
    <section className="py-16 px-4 bg-navy-dark">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img src={curingBags} alt="Curing Bags" className="w-full h-64 md:h-full object-cover" />
              </div>
              <div className="md:w-2/3 p-6 md:p-8">
                <h3 className="text-2xl font-display font-bold text-white mb-3">Curing Bags</h3>
                <p className="text-white/60 font-body text-sm leading-relaxed mb-3">
                  <strong className="text-white/80">Curing Bags:</strong> Butyl Rubber Curing Bags are used for tyre retreading. We are offering a wide range of Curing Bags that resist high heat pressure, have long life and are flexible to use.
                </p>
                <p className="text-white/60 font-body text-sm leading-relaxed mb-6">
                  <strong className="text-white/80">Automotive Curing Bags:</strong> Our Automotive Curing Bags are widely appreciated for their durability. These bags are highly resistant to heat and help in multiple retreads.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-crimson/20">
                        {["Sr. No.", "Size", "Valve", "PCS PER BAG", "PCS PER CARTON"].map((h) => (
                          <th key={h} className="px-3 py-2 text-left text-crimson font-body font-semibold whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row, i) => (
                        <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          {row.map((cell, j) => (
                            <td key={j} className="px-3 py-2 text-white/70 font-body whitespace-nowrap">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default CuringBags;
