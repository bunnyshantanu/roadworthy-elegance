import Breadcrumb from "@/components/Breadcrumb";
import AnimatedSection from "@/components/AnimatedSection";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => (
  <>
    <Breadcrumb title="Contact Us" items={[{ label: "Contact Us" }]} />
    <section className="py-16 px-4 bg-navy-dark">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <AnimatedSection>
            <h2 className="text-2xl font-display font-bold text-white mb-6">Get In Touch</h2>
            <div className="space-y-6">
              {[
                { icon: Phone, label: "Phone", value: "+91-9827036135", href: "tel:+919827036135" },
                { icon: Mail, label: "Email", value: "bkrubber1@gmail.com", href: "mailto:bkrubber1@gmail.com" },
                { icon: MapPin, label: "Address", value: "Pithampur Industrial Area, Dist. Dhar, M.P., India" },
                { icon: Clock, label: "Working Hours", value: "Mon - Sat: 9:00 AM - 6:00 PM" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-crimson/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-crimson" />
                  </div>
                  <div>
                    <h4 className="text-white font-body font-semibold text-sm">{item.label}</h4>
                    {item.href ? (
                      <a href={item.href} className="text-white/60 font-body text-sm hover:text-crimson transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-white/60 font-body text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps */}
            <div className="mt-8 rounded-xl overflow-hidden glass-card">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.5!2d75.6!3d22.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPithampur!5e0!3m2!1sen!2sin!4v1000000000000!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="BK Rubber Location"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-display font-semibold text-white mb-6">Send us a Message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
                <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
                <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors" />
                <textarea rows={5} placeholder="Your Message" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body focus:border-crimson focus:outline-none transition-colors resize-none" />
                <button type="submit" className="w-full px-8 py-3 bg-crimson text-white font-semibold rounded-lg hover:bg-crimson-dark transition-all shadow-lg shadow-crimson/30">
                  Send Message
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  </>
);

export default Contact;
