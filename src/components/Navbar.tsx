import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navLink = (href: string, label: string) => {
    if (isHome) {
      return (
        <a href={href} className="text-muted-foreground hover:text-foreground transition-colors">
          {label}
        </a>
      );
    }
    return (
      <Link to={`/${href}`} className="text-muted-foreground hover:text-foreground transition-colors">
        {label}
      </Link>
    );
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-background/80 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="font-display font-bold text-primary-foreground text-lg">M</span>
          </div>
          <span className="font-display font-semibold text-foreground text-lg hidden sm:block">
            Mahmoud Alaa
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLink("#services", "Services")}
          <Link to="/portfolio" className="text-muted-foreground hover:text-foreground transition-colors">
            Portfolio
          </Link>
          {navLink("#pricing", "Pricing")}
          {navLink("#about", "About")}
        </div>

        {/* CTA Button */}
        {isHome ? (
          <a href="#contact" className="btn-primary text-sm">
            Get in Touch
            <ArrowRight className="w-4 h-4" />
          </a>
        ) : (
          <Link to="/#contact" className="btn-primary text-sm">
            Get in Touch
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
