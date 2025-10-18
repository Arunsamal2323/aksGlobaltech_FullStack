import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Smooth scroll to top when a footer link is clicked
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold mb-6">
              <Link to="/" onClick={scrollToTop} className="flex items-center gap-2">
                <img
                  src={logo}
                  alt="AKS GlobalTech Logo"
                  className="h-25 w-20 object-contain"
                />
                <span className="text-orange-500 font-bold">AKS</span>
                <span className="text-blue-800 font-bold">GlobalTech</span>
              </Link>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Delivering innovative IT solutions that drive growth and transform
              businesses worldwide.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61570392309082"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-500 transition"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://x.com/AKSGlobaltech"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-500 transition"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://www.linkedin.com/company/aks-globaltech/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-500 transition"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.instagram.com/aksglobaltech/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-cyan-500 transition"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/services/it-consulting" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  IT Consulting
                </Link>
              </li>
              <li>
                <Link to="/services/software-development" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  Software Development
                </Link>
              </li>
              <li>
                <Link to="/services/digital-marketing" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link to="/services/mobile-app-development" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link to="/services/datascience" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  Data Science & AI
                </Link>
              </li>
              <li>
                <Link to="/services/blockchain" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  Blockchain Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-6">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about-us" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/career" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/blog" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-400">
                <MapPin size={20} className="flex-shrink-0 text-cyan-400" />
                <span>
                  Kendriya Vidyalaya No.3, Chandrasekharpur, Bhubaneswar, Odisha 751017
                </span>
              </li>
              <li className="flex gap-3 text-slate-400">
                <Phone size={20} className="flex-shrink-0 text-cyan-400" />
                <a href="tel:+919583632323" className="hover:text-cyan-400 transition">
                  +91 95836 32323
                </a>
              </li>
              <li className="flex gap-3 text-slate-400">
                <Mail size={20} className="flex-shrink-0 text-cyan-400" />
                <a
                  href="mailto:info@aksglobaltech.com"
                  className="hover:text-cyan-400 transition"
                >
                  info@aksglobaltech.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © {currentYear} AKS GlobalTech. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/privacy-policy" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                Privacy Policy
              </Link>
              <Link to="/terms-conditions" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                Terms of Service
              </Link>
              <Link to="/cookie-policy" onClick={scrollToTop} className="text-slate-400 hover:text-cyan-400 transition">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
