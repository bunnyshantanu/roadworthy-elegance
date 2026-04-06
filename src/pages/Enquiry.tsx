import Breadcrumb from "@/components/Breadcrumb";
import AnimatedSection from "@/components/AnimatedSection";
import { Send } from "lucide-react";

const Enquiry = () => (
  <>
    <Breadcrumb title="Enquiry" items={[{ label: "Enquiry" }]} />
    <section className="py-16 px-4 bg-navy-dark">
      <div className="max-w-3xl mx-auto">
        <AnimatedSection>
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-display font-bold text-white mb-6">Get a Quote</h2>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-5">
                <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
                <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
                <input type="text" placeholder="Company Name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
              </div>
              <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white/60 font-body focus:border-crimson focus:outline-none transition-colors">
                <option value="">Select Product</option>
                <option>Butyl Tubes</option>
                <option>Curing Bags</option>
                <option>Flaps</option>
                <option>Rubber Compound</option>
              </select>
              <textarea rows={5} placeholder="Your Message" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors resize-none" />
              <button type="submit" className="flex items-center gap-2 px-8 py-3 bg-crimson text-white font-semibold rounded-lg hover:bg-crimson-dark transition-all shadow-lg shadow-crimson/30">
                <Send className="w-5 h-5" /> Send Enquiry
              </button>
            </form>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Enquiry;
