import Breadcrumb from "@/components/Breadcrumb";
import AnimatedSection from "@/components/AnimatedSection";
import { Upload, Send } from "lucide-react";

const Career = () => (
  <>
    <Breadcrumb title="Career" items={[{ label: "Career" }]} />
    <section className="py-16 px-4 bg-navy-dark">
      <div className="max-w-3xl mx-auto">
        <AnimatedSection>
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-display font-bold text-white mb-6">Join Our Team</h2>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-5">
                <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
                <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
                <input type="text" placeholder="Position Applied For" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
              </div>
              <div className="border-2 border-dashed border-white/10 rounded-lg p-6 text-center hover:border-crimson/50 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-white/40 mx-auto mb-2" />
                <p className="text-white/40 font-body text-sm">Upload your Resume (PDF/DOC)</p>
              </div>
              <textarea rows={4} placeholder="Cover Letter / Additional Info" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors resize-none" />
              <button type="submit" className="flex items-center gap-2 px-8 py-3 bg-crimson text-white font-semibold rounded-lg hover:bg-crimson-dark transition-all shadow-lg shadow-crimson/30">
                <Send className="w-5 h-5" /> Submit Application
              </button>
            </form>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Career;
