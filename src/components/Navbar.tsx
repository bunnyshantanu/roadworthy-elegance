import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import logo from "@/assets/logo.jpg";

const productLinks = [
  { label: "Butyl Tubes", href: "/butyl-tubes" },
  { label: "Curing Bags", href: "/curing-bags" },
  { label: "Flaps", href: "/flaps" },
  { label: "Rubber Compound", href: "/rubber-compound" },
  { label: "Packaging", href: "/packaging" },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Products", href: "/products", children: productLinks },
  { label: "Downloads", href: "/downloads" },
  { label: "Presence", href: "/presence" },
  { label: "Enquiry", href: "/enquiry" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setDropdownOpen(false); }, [location]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-crimson text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-2">
          <div className="flex items-center gap-4">
            <a href="mailto:bkrubber1@gmail.com" className="flex items-center gap-1 hover:underline">
              <Mail className="w-3.5 h-3.5" /> bkrubber1@gmail.com
            </a>
            <a href="tel:+919827036135" className="flex items-center gap-1 hover:underline">
              <Phone className="w-3.5 h-3.5" /> +91-9827036135
            </a>
          </div>
          <span className="font-semibold hidden md:block">ISO 9001:2008 & BIS CERTIFIED COMPANY</span>
        </div>
      </div>

      {/* Main nav */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-navy-dark/95 backdrop-blur-md shadow-2xl" : "bg-navy/95 backdrop-blur-sm"}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="BK Stone" className="h-12 w-auto" style={{ borderRadius: "6px" }} />
          </Link>

          {/* Desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link to={link.href} className="flex items-center gap-1 px-3 py-2 text-sm font-body font-medium text-white/90 hover:text-crimson transition-colors">
                    {link.label} <ChevronDown className="w-3.5 h-3.5" />
                  </Link>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 bg-navy-dark border border-white/10 rounded-lg shadow-2xl py-2 min-w-[200px]">
                      {link.children.map((child) => (
                        <Link key={child.href} to={child.href} className="block px-4 py-2 text-sm text-white/80 hover:text-crimson hover:bg-white/5 transition-all">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={link.href} to={link.href} className="px-3 py-2 text-sm font-body font-medium text-white/90 hover:text-crimson transition-colors">
                  {link.label}
                </Link>
              )
            )}
            <Link to="/enquiry" className="ml-3 px-5 py-2 bg-crimson text-white text-sm font-semibold rounded-lg hover:bg-crimson-dark transition-all shadow-lg shadow-crimson/30">
              Get a Quote
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="lg:hidden text-white p-2">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-navy-dark border-t border-white/10 px-4 py-4">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link to={link.href} className="block py-2 text-white/90 hover:text-crimson">
                  {link.label}
                </Link>
                {link.children?.map((child) => (
                  <Link key={child.href} to={child.href} className="block py-1.5 pl-4 text-sm text-white/60 hover:text-crimson">
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
            <Link to="/enquiry" className="block mt-3 text-center px-5 py-2 bg-crimson text-white rounded-lg font-semibold">
              Get a Quote
            </Link>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
