import { Link } from "react-router-dom";
import { Shield, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white" data-testid="footer">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-lg" style={{ fontFamily: 'Merriweather, serif' }}>
                  KrishnaKant Gupta
                </p>
                <p className="text-xs text-gray-400">Trusted LIC Agent</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted partner for life insurance solutions. Helping families secure their future since 2009.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white" style={{ fontFamily: 'Merriweather, serif' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "LIC Plans", path: "/plans" },
                { name: "Awards", path: "/awards" },
                { name: "About Me", path: "/about" },
                { name: "Calculator", path: "/calculator" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                    data-testid={`footer-link-${link.name.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plan Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-white" style={{ fontFamily: 'Merriweather, serif' }}>
              Plan Categories
            </h4>
            <ul className="space-y-2">
              {[
                { name: "Term Plans", path: "/plans?category=term" },
                { name: "Endowment Plans", path: "/plans?category=endowment" },
                { name: "Money Back Plans", path: "/plans?category=money_back" },
                { name: "Child Plans", path: "/plans?category=child" },
                { name: "Pension Plans", path: "/plans?category=pension" },
                { name: "ULIPs", path: "/plans?category=ulip" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white" style={{ fontFamily: 'Merriweather, serif' }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/919977186988"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-[#25D366] text-sm transition-colors"
                  data-testid="footer-whatsapp"
                >
                  <Phone className="w-4 h-4" />
                  +91 99771 86988
                </a>
              </li>
              <li>
                <a
                  href="tel:+919977186988"
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
                  data-testid="footer-phone"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="bg-slate-800/50 rounded-lg p-4 mb-6">
            <p className="text-xs text-gray-400 leading-relaxed" data-testid="footer-disclaimer">
              <strong className="text-gray-300">Disclaimer:</strong> This website is managed by KrishnaKant Gupta, an independent LIC agent, and is not the official website of Life Insurance Corporation of India (LIC). 
              For official information, please visit{" "}
              <a
                href="https://licindia.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                licindia.in
              </a>
              . Insurance is subject to terms and conditions. Please read the policy documents carefully before investing.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} KrishnaKant Gupta. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/admin" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
