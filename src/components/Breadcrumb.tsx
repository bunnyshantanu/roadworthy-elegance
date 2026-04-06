import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import heroTubes from "@/assets/hero-tubes.jpg";

interface Props {
  title: string;
  items: { label: string; href?: string }[];
}

const Breadcrumb = ({ title, items }: Props) => (
  <div className="relative h-48 md:h-56 overflow-hidden">
    <img src={heroTubes} alt="" className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-navy-dark/80" />
    <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">{title}</h1>
      <div className="flex items-center gap-2 text-sm text-steel-light">
        <Link to="/" className="flex items-center gap-1 hover:text-crimson transition-colors">
          <Home className="w-4 h-4" /> Home
        </Link>
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-2">
            <ChevronRight className="w-4 h-4" />
            {item.href ? (
              <Link to={item.href} className="hover:text-crimson transition-colors">{item.label}</Link>
            ) : (
              <span className="text-crimson">{item.label}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default Breadcrumb;
