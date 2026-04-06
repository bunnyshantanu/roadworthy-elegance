import AnimatedSection from "./AnimatedSection";
import { Link } from "react-router-dom";

const AboutSection = () => (
  <section className="py-20 px-4 bg-navy-dark">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <AnimatedSection>
          <span className="text-crimson font-body text-sm uppercase tracking-widest">About Us</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mt-2 mb-6">
            B. K. Rubber Industries Private Limited
          </h2>
          <p className="text-white/70 font-body leading-relaxed mb-4">
            Established in 1985, B.K. Rubber Industries Pvt. Ltd. is a leading manufacturer of Butyl Tubes for Tyres, Curing Bags for Retreading of Tyres, Flaps and Rubber Compound. Our unit is situated in PITHAMPUR industrial area, Dist. Dhar, M.P. (INDIA).
          </p>
          <p className="text-white/70 font-body leading-relaxed mb-6">
            Under the guidance of Mr. Jaswant Kumar Goomber and Mr. Bhupendra Kumar Goomber, our company has become a pioneer in the industry. We are ISO 9001:2008 certified and BIS approved for ISI mark.
          </p>
          <Link to="/about" className="inline-block px-6 py-3 bg-crimson text-white font-semibold rounded-lg hover:bg-crimson-dark transition-all shadow-lg shadow-crimson/30">
            Learn More
          </Link>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <div className="grid grid-cols-2 gap-4">
            {[
              { val: "1985", label: "Established" },
              { val: "BKSTONE", label: "Brand Name" },
              { val: "ISO", label: "Certified" },
              { val: "ISI", label: "Mark Approved" },
            ].map((item) => (
              <div key={item.label} className="glass-card rounded-xl p-6 text-center">
                <div className="text-2xl font-display font-bold text-crimson">{item.val}</div>
                <div className="text-sm text-white/60 font-body mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default AboutSection;
