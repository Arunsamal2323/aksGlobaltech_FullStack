import { useState } from "react";
import { Menu, X, Phone, Mail, ChevronDown, Sparkles, Code, Zap, Brain, Smartphone, Link2 } from "lucide-react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navigate = useNavigate();

  const services = [
    { name: "IT Consulting", path: "/services/it-consulting", icon: Sparkles },
    { name: "Software Development", path: "/services/software-development", icon: Code },
    { name: "Digital Marketing", path: "/services/digital-marketing", icon: Zap },
    { name: "Mobile App Development", path: "/services/mobile-app-development", icon: Smartphone },
    { name: "Data Science", path: "/services/datascience", icon: Brain },
    { name: "Blockchain", path: "/services/blockchain", icon: Link2 },
  ];

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  const handleLinkClick = (path) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate(path);
    setIsMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <>
      {/* --- Animated Top Info Bar with Neon Glow --- */}
      <div className="bg-gradient-to-r from-purple-900 via-slate-900 to-pink-900 text-white py-3 hidden md:block animate-pulse-slow">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex gap-8">
              <a
                href="tel:+919583632323"
                className="flex items-center gap-2 hover:text-purple-300 transition-all duration-300 hover:scale-105 group"
              >
                <Phone size={14} className="group-hover:animate-bounce" />
                <span>+91 9583632323</span>
              </a>
              <a
                href="mailto:info@aksglobaltech.com"
                className="flex items-center gap-2 hover:text-purple-300 transition-all duration-300 hover:scale-105 group"
              >
                <Mail size={14} className="group-hover:animate-bounce" />
                <span>info@aksglobaltech.com</span>
              </a>
            </div>
            <div className="flex gap-4 animate-slide-in">
              <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
                Mon - Fri: 9:00 AM - 6:00 PM
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* --- Main Header with Glassmorphism & Neon Effects --- */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 shadow-2xl sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Animated Logo with 3D Tilt */}
            <div
              className="text-2xl font-bold cursor-pointer flex items-center gap-2 group relative perspective-1000"
              onClick={() => handleLinkClick("/")}
            >
              <div className="relative">
                <img
                  src={logo}
                  alt="AKS GlobalTech Logo"
                  className="h-12 w-auto object-contain transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full blur opacity-30 animate-ping-slow"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-orange-500 font-bold text-xl leading-none bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent animate-gradient-shift">
                  AKS
                </span>
                <span className="text-xs text-purple-500 font-semibold animate-pulse">GlobalTech</span>
              </div>
            </div>

            {/* Desktop Navigation with Neon Hover & Slide Animations */}
            <nav className="hidden lg:flex items-center gap-8">
              <button
                onClick={() => handleLinkClick("/")}
                className="text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:scale-110 relative group"
              >
                Home
                <span className="absolute inset-0 bg-cyan-500 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></span>
              </button>

              {/* Services Dropdown with Crazy Slide & Glow */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("services")}
                  className="flex items-center gap-1 text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:scale-110 relative group"
                >
                  Services
                  <ChevronDown
                    size={16}
                    className={`transform transition-transform duration-300 ${
                      activeDropdown === "services" ? "rotate-180" : ""
                    } group-hover:animate-bounce`}
                  />
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                </button>

                {activeDropdown === "services" && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white/90 backdrop-blur-md shadow-2xl rounded-xl py-3 z-50 border border-white/20 animate-slide-down origin-top">
                    <div className="space-y-1">
                      {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                          <button
                            key={index}
                            onClick={() => handleLinkClick(service.path)}
                            className="flex items-center gap-3 w-full text-left px-4 py-3 text-slate-700 hover:bg-gradient-to-r hover:from-cyan-50 hover:to-blue-50 hover:text-cyan-600 transition-all duration-300 hover:pl-6 group rounded-lg mx-1"
                          >
                            <Icon size={18} className="text-cyan-500 group-hover:animate-spin-slow opacity-70" />
                            <span className="font-medium">{service.name}</span>
                            <div className="ml-auto w-1 h-1 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleLinkClick("/about-us")}
                className="text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:scale-110 relative group"
              >
                About Us
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button
                onClick={() => handleLinkClick("/career")}
                className="text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:scale-110 relative group"
              >
                Career
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button
                onClick={() => handleLinkClick("/blog")}
                className="text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:scale-110 relative group"
              >
                Blog
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button
                onClick={() => handleLinkClick("/contact")}
                className="text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:scale-110 relative group"
              >
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </button>
            </nav>

            {/* CTA Button with Explosive Hover */}
            <div className="hidden lg:block">
              <button
                onClick={() => handleLinkClick("/internship")}
                className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-bold relative overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
              >
                <span className="relative z-10">Looking For Internship</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 animate-pulse"></div>
              </button>
            </div>

            {/* Mobile Menu Button with Spin */}
            <button
              className="lg:hidden text-slate-700 relative group"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="transition-transform duration-300 group-hover:rotate-180">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </div>
              <span className="absolute inset-0 bg-cyan-500 rounded-full blur opacity-0 group-hover:opacity-30 transition-opacity"></span>
            </button>
          </div>
        </div>

        {/* --- Mobile Navigation with Wild Slide & Icons --- */}
        {isMenuOpen && (
          <div className="lg:hidden bg-gradient-to-b from-white/90 to-slate-50/90 backdrop-blur-md border-t border-white/20 animate-slide-up">
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col gap-4">
                <button
                  onClick={() => handleLinkClick("/")}
                  className="text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:pl-4 py-3 flex items-center gap-2 group"
                >
                  <Sparkles size={20} className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-all" />
                  Home
                </button>

                {/* Mobile Services Dropdown with Icons & Bounce */}
                <div>
                  <button
                    onClick={() => toggleDropdown("mobile-services")}
                    className="flex items-center justify-between w-full text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 py-3 group"
                  >
                    <div className="flex items-center gap-2">
                      <Zap size={20} className="text-cyan-500 group-hover:animate-bounce" />
                      Services
                    </div>
                    <ChevronDown
                      size={16}
                      className={`transform transition-transform duration-300 ${
                        activeDropdown === "mobile-services" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeDropdown === "mobile-services" && (
                    <div className="pl-6 mt-2 space-y-2 animate-fade-in">
                      {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                          <button
                            key={index}
                            onClick={() => handleLinkClick(service.path)}
                            className="flex items-center gap-3 text-left text-slate-600 hover:text-cyan-500 py-2 transition-all duration-300 group w-full hover:pl-4"
                          >
                            <Icon size={16} className="text-cyan-500 group-hover:animate-pulse opacity-70" />
                            <span>{service.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleLinkClick("/about-us")}
                  className="text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:pl-4 py-3 flex items-center gap-2 group"
                >
                  <Brain size={20} className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-all" />
                  About Us
                </button>
                <button
                  onClick={() => handleLinkClick("/career")}
                  className="text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:pl-4 py-3 flex items-center gap-2 group"
                >
                  <Code size={20} className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-all" />
                  Career
                </button>
                <button
                  onClick={() => handleLinkClick("/blog")}
                  className="text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:pl-4 py-3 flex items-center gap-2 group"
                >
                  <Link2 size={20} className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-all" />
                  Blog
                </button>
                <button
                  onClick={() => handleLinkClick("/contact")}
                  className="text-slate-700 hover:text-cyan-500 font-medium transition-all duration-300 hover:pl-4 py-3 flex items-center gap-2 group"
                >
                  <Phone size={20} className="text-cyan-500 opacity-0 group-hover:opacity-100 transition-all" />
                  Contact
                </button>
                <button
                  onClick={() => handleLinkClick("/internship")}
                  className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-all duration-300 text-center mt-4 shadow-lg hover:shadow-xl relative overflow-hidden group"
                >
                  <span className="relative z-10">Looking For Internship</span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 animate-pulse"></div>
                </button>
              </nav>
            </div>
          </div>
        )}
      </header>

     
    </>
  );
}