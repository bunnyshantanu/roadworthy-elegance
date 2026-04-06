import Breadcrumb from "@/components/Breadcrumb";
import AnimatedSection from "@/components/AnimatedSection";
import rubberImg from "@/assets/rubber-compound.jpg";

const RubberCompound = () => (
  <>
    <Breadcrumb title="Rubber Compound" items={[{ label: "Products", href: "/products" }, { label: "Rubber Compound" }]} />
    <section className="py-16 px-4 bg-navy-dark">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img src={rubberImg} alt="Rubber Compound" className="w-full h-64 md:h-full object-cover" />
              </div>
              <div className="md:w-2/3 p-6 md:p-8">
                <h3 className="text-2xl font-display font-bold text-white mb-4">Rubber Compound</h3>
                <div className="space-y-4 text-white/60 font-body text-sm leading-relaxed">
                  <p>Rubber compound is combination of 8 to 15 ingredients. It is basically the mixture of base polymer and other chemicals.</p>
                  <p>Our Product has high quality properties that meet international standards. These are produced from natural rubber, butyl rubber, epdm rubber and others as per our client requirements.</p>
                  <p>Our product is widely appreciated for its features and application. The products are tough, durable and easy to use.</p>
                  <p className="text-crimson font-semibold">BK Rubber serves certified and high quality Rubber Compound.</p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default RubberCompound;
