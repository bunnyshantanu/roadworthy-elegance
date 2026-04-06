import Breadcrumb from "@/components/Breadcrumb";
import AnimatedSection from "@/components/AnimatedSection";

const Presence = () => (
  <>
    <Breadcrumb title="Presence" items={[{ label: "Presence" }]} />
    <section className="py-16 px-4 bg-navy-dark">
      <div className="max-w-6xl mx-auto space-y-12">
        <AnimatedSection className="text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-crimson mb-2">B.K. RUBBER INDUSTRIES (P) LIMITED</h2>
          <p className="text-white/60 font-body">ISO 9001:2008 & BIS CERTIFIED COMPANY</p>
        </AnimatedSection>

        <AnimatedSection>
          <h3 className="text-xl font-display font-semibold text-white text-center mb-6">Our Presence In India</h3>
          <div className="flex justify-center">
            <img src="https://www.bkstonetyretube.com/bkrubberimages/india-trail1.png" alt="India Map" loading="lazy" className="max-w-full md:max-w-lg rounded-xl" />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <h3 className="text-xl font-display font-semibold text-white text-center mb-6">World Map</h3>
          <div className="flex justify-center">
            <img src="https://www.bkstonetyretube.com/bkrubberimages/worldmap1.jpg" alt="World Map" loading="lazy" className="max-w-full rounded-xl" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Presence;
