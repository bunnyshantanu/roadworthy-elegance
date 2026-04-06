import Breadcrumb from "@/components/Breadcrumb";
import AnimatedSection from "@/components/AnimatedSection";

const packagingImages = [
  "https://www.bkstonetyretube.com/bkrubberimages/572002_BK%20STONE%20TUBE%20PACK%20FRONT.png",
  "https://www.bkstonetyretube.com/bkrubberimages/94359_BK%20STONE%20BAG%20390%20X%20520MM%20FRONT%20(2).jpg",
  "https://www.bkstonetyretube.com/bkrubberimages/395671_WhatsApp_Image_2022-01-21_at_6.13.54_PM-removebg-preview.png",
  "https://www.bkstonetyretube.com/bkrubberimages/packing.jpg",
  "https://www.bkstonetyretube.com/bkrubberimages/565126_vivon-front.jpg",
  "https://www.bkstonetyretube.com/bkrubberimages/68904_vivon-back.jpg",
  "https://www.bkstonetyretube.com/bkrubberimages/917484_BK%20STONE%20TUBE%20PACK%20BACK.png",
];

const Packaging = () => (
  <>
    <Breadcrumb title="Packaging" items={[{ label: "Products", href: "/products" }, { label: "Packaging" }]} />
    <section className="py-16 px-4 bg-navy-dark">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold text-white">Packaging</h2>
          <div className="w-16 h-1 bg-crimson mx-auto mt-4" />
        </AnimatedSection>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {packagingImages.map((img, i) => (
            <AnimatedSection key={i} delay={i * 0.05}>
              <div className="glass-card rounded-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_10px_30px_-10px_hsl(var(--crimson)/0.3)]">
                <img src={img} alt={`Packaging ${i + 1}`} loading="lazy" className="w-full h-48 object-contain bg-white/5 p-4" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Packaging;
