import Breadcrumb from "@/components/Breadcrumb";
import AnimatedSection from "@/components/AnimatedSection";
import flapsImg from "@/assets/flaps.jpg";

const rows = [
  ["1","12.00/13.00 -24","","15","15"],
  ["2","11.00/12.00 - 20 (NR) CLIP","","18","18"],
  ["3","9.00 R 20/10.00 R 20 (NR) CLIP (210 MM)","","28","28"],
  ["4","9.00 R 20/10.00 R 20 (NR) CLIP (180 MM)","","28","28"],
  ["5","8.25 - 20 (NR) CLIP","","28","28"],
  ["6","7.50/8.25/9.00 - 16 (NR) CLIP","","40","40"],
  ["7","7.00 - 15 (NR) CLIP","","40","40"],
  ["8","9.00/10.00 -20(EPDM) CLIP","","28","28"],
  ["9","7.50 - 16 (EPDM) CLIP","","40","40"],
];

const Flaps = () => (
  <>
    <Breadcrumb title="Flaps" items={[{ label: "Products", href: "/products" }, { label: "Flaps" }]} />
    <section className="py-16 px-4 bg-navy-dark">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img src={flapsImg} alt="Flaps" className="w-full h-64 md:h-full object-cover" />
              </div>
              <div className="md:w-2/3 p-6 md:p-8">
                <h3 className="text-2xl font-display font-bold text-white mb-3">Flaps</h3>
                <p className="text-white/60 font-body text-sm leading-relaxed mb-3">
                  <strong className="text-white/80">Flaps:</strong> We serve and offer highly durable and robust Tyre Flaps that are widely used in the automobile industry. These are made from high quality rubber and can bear extremely rough conditions.
                </p>
                <p className="text-white/60 font-body text-sm leading-relaxed mb-6">
                  <strong className="text-white/80">Tyre Flaps:</strong> These Tyre Flaps protect the tubes from damage and impairment. These flaps are capable of bearing extreme heat and pressure. Our products give assurance of optimum quality and value to our customers.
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

export default Flaps;
