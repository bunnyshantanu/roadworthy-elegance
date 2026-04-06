import Breadcrumb from "@/components/Breadcrumb";
import AnimatedSection from "@/components/AnimatedSection";
import { Download } from "lucide-react";

const Downloads = () => (
  <>
    <Breadcrumb title="Downloads" items={[{ label: "Downloads" }]} />
    <section className="py-16 px-4 bg-navy-dark">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-white/70 font-body leading-relaxed mb-8 max-w-3xl">
            <strong className="text-white">B. K. Rubber Industries Private Limited</strong> — Our Company rigorously scrutinise the quality parameters to ensure durability of the products. We keep a check of consistency, dimensional accuracy and strength on all the steps of the production process. We are certified ISO 9001:2008 company and approved by Bureau of Indian standards for using ISI mark.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mb-12">
          <div className="flex flex-wrap gap-4">
            <a href="https://www.bkstonetyretube.com/uploadproductimg/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-crimson text-white rounded-lg font-semibold hover:bg-crimson-dark transition-all shadow-lg shadow-crimson/30">
              <Download className="w-5 h-5" /> Download Domestic Brochure
            </a>
            <a href="https://www.bkstonetyretube.com/uploadproductimg/6353b2c6b0471Form_MGT_7A%20.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 glass-card text-white rounded-lg font-semibold hover:bg-white/10 transition-all">
              <Download className="w-5 h-5" /> Download MGT_7A 21-22
            </a>
            <a href="https://www.bkstonetyretube.com/uploadproductimg/6353bdd105671Form_MGT_7A%2020-21.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 glass-card text-white rounded-lg font-semibold hover:bg-white/10 transition-all">
              <Download className="w-5 h-5" /> Download MGT_7A 20-21
            </a>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              "https://www.bkstonetyretube.com/uploadproductimg/ISO-CERTIFICATE_page-0001.jpg",
              "https://www.bkstonetyretube.com/uploadproductimg/India-mart-trustsheel-certifiacte.jpg",
            ].map((img, i) => (
              <div key={i} className="glass-card rounded-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300">
                <img src={img} alt={`Certificate ${i + 1}`} loading="lazy" className="w-full h-auto" />
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Downloads;
