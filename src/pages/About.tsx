import Breadcrumb from "@/components/Breadcrumb";
import AnimatedSection from "@/components/AnimatedSection";

const About = () => (
  <>
    <Breadcrumb title="About Us" items={[{ label: "About Us" }]} />
    <section className="py-16 px-4 bg-navy-dark">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">B. K. Rubber Industries Private Limited</h2>
          <div className="space-y-4 text-white/70 font-body leading-relaxed">
            <p>B. K. Rubber Industries Private Limited was established in the year 1985. Our Company is a leading manufacturer of Butyl Tubes for Tyres, Curing Bags for Retreading of Tyres, Flaps and Rubber Compound. We at BK Rubber aim to manufacture and distribute best quality products.</p>
            <p>Today we are the established manufacturing which has made a continuous improvement in the supply of various genuine and trusted quality products. Under the insightful guidance of Mr. Jaswant Kumar Goomber and Mr. Bhupendra Kumar Goomber our company has made its way to became a pioneer in the industry.</p>
            <p>Our unit is situated in PITHAMPUR industrial area Dist. Dhar M.P. (INDIA). We are in production since 1987. Our brand name is 'BKSTONE'. We manufacture butyl tubes for Tires of sizes for 2/3 wheelers, Passenger Cars, LCVs, Truck/Bus, Tractor Rear, Off the Road Tires etc. We are an ISO certified company. Also our tubes are ISI marked.</p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-10">
          <h3 className="text-xl font-display font-semibold text-white mb-3">We market our products in the following sections</h3>
          <ul className="space-y-2 text-white/70 font-body">
            <li className="flex items-center gap-2"><span className="w-2 h-2 bg-crimson rounded-full" />Replacement market through distributors in various states of India.</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 bg-crimson rounded-full" />State Road Transport Undertakings of India.</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 bg-crimson rounded-full" />Export to Nepal, Bangladesh and Pakistan.</li>
          </ul>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="mt-10">
          <h3 className="text-xl font-display font-semibold text-white mb-3">Quality & Testing</h3>
          <div className="space-y-4 text-white/70 font-body leading-relaxed">
            <p>We always have been a patron of new and innovative technology and are constantly seeking to upgrade the methodologies currently in use. The commitment to quality starts at the very beginning of the process.</p>
            <p>We take pride in the world-class quality standards already in place, by making sure that every product that goes out is tried and tested to withstand the toughest conditions.</p>
            <p>Raw material is released only after physical & chemical testing although it is procured from approved sources only.</p>
            <p>Strict process control measures are taken and every tube passes through pre-defined specifications. We have well equipped laboratory where in finished product is tested and every lot of tubes, flaps & curing tubes are tested and released thereafter.</p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.3} className="mt-10">
          <h3 className="text-xl font-display font-semibold text-white mb-3">Design and Development</h3>
          <div className="space-y-4 text-white/70 font-body leading-relaxed">
            <p>New designs are passed & tested before they are given for commercial production.</p>
            <p>Continuous feedback from customers on products is taken to keep our quality at the best. These feedbacks help to develop product quality of international standards.</p>
            <p>We keep ourselves up-to-date with new technology to offer better quality and efficiency. We are ISO and BIS certified company.</p>
            <p>Our expertise enables us to respond to the market developments and specific needs of the clients, thereby making us one of the most dependable suppliers in the industry.</p>
            <p>Our team comprises of dedicated dynamic professionals who understand the customers' requirement and work hard to delight them. Our success stands on three pillars- wide product range, world-class technology and efficient team.</p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default About;
