import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => (
  <footer className="bg-gradient-to-b from-navy-dark to-[hsl(220,50%,5%)] pt-16 pb-6 px-4 relative overflow-hidden">
    {/* Background decorations */}
    <div className="absolute top-0 left-0 w-64 h-64 rounded-full border border-crimson/10 animate-spin-slow" />
    <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full border border-white/5 animate-spin-slow" style={{ animationDirection: "reverse" }} />

    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid md:grid-cols-4 gap-8 mb-12">
        <div>
          <img src={logo} alt="BK Stone" className="h-14 mb-4" style={{ borderRadius: "6px" }} />
          <p className="text-white/50 text-sm font-body leading-relaxed">
            Premium Quality Automotive Butyl Tubes since 1985. Strong Companion of Your Tyre.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
          <div className="space-y-2">
            {[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "Products", href: "/products" },
              { label: "Downloads", href: "/downloads" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <Link key={l.href} to={l.href} className="block text-sm text-white/50 hover:text-crimson transition-colors font-body">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-4">Products</h4>
          <div className="space-y-2">
            {[
              { label: "Butyl Tubes", href: "/butyl-tubes" },
              { label: "Curing Bags", href: "/curing-bags" },
              { label: "Flaps", href: "/flaps" },
              { label: "Rubber Compound", href: "/rubber-compound" },
              { label: "Packaging", href: "/packaging" },
            ].map((l) => (
              <Link key={l.href} to={l.href} className="block text-sm text-white/50 hover:text-crimson transition-colors font-body">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-white/50 font-body">
            <a href="tel:+919827036135" className="flex items-center gap-2 hover:text-crimson transition-colors">
              <Phone className="w-4 h-4 text-crimson" /> +91-9827036135
            </a>
            <a href="mailto:bkrubber1@gmail.com" className="flex items-center gap-2 hover:text-crimson transition-colors">
              <Mail className="w-4 h-4 text-crimson" /> bkrubber1@gmail.com
            </a>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-crimson mt-0.5" />
              <span>Pithampur Industrial Area, Dist. Dhar, M.P., India</span>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            {[Facebook, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 glass-card rounded-full flex items-center justify-center hover:bg-crimson/20 transition-all">
                <Icon className="w-4 h-4 text-white/60" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 text-center text-sm text-white/30 font-body">
        © {new Date().getFullYear()} B.K. Rubber Industries Pvt. Ltd. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
