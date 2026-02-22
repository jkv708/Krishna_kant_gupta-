import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Shield, Calculator, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Plans", path: "/plans" },
    { name: "Awards", path: "/awards" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Calculator", path: "/calculator" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" data-testid="logo-link">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-primary text-lg leading-tight" style={{ fontFamily: 'Merriweather, serif' }}>
                KrishnaKant Gupta
              </p>
              <p className="text-xs text-gray-500">Trusted LIC Agent</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-link-${link.name.toLowerCase()}`}
                className={`nav-link text-sm font-medium ${
                  isActive(link.path) ? "active" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/calculator">
              <Button variant="outline" size="sm" className="rounded-full gap-2" data-testid="nav-calculator-btn">
                <Calculator className="w-4 h-4" />
                Premium Calculator
              </Button>
            </Link>
            <a
              href="https://wa.me/919977186988?text=Hi%2C%20I%20want%20to%20know%20about%20LIC%20plans"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nav-whatsapp-btn"
            >
              <Button className="bg-[#25D366] hover:bg-[#128C7E] rounded-full gap-2">
                <Phone className="w-4 h-4" />
                WhatsApp
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            data-testid="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100 mobile-menu-enter">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  data-testid={`mobile-nav-link-${link.name.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? "bg-primary/10 text-primary"
                      : "hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="px-4 pt-4 flex flex-col gap-3">
                <a
                  href="https://wa.me/919977186988?text=Hi%2C%20I%20want%20to%20know%20about%20LIC%20plans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                  data-testid="mobile-whatsapp-btn"
                >
                  <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] rounded-full gap-2">
                    <Phone className="w-4 h-4" />
                    Chat on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
