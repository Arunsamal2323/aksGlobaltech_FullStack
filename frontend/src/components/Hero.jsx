import React, { useState, useEffect, useRef } from "react";
import { Send, ChevronDown } from "lucide-react";
import { sendContactMessage } from "../services/api";
import HeroImg from "../assets/hero.png";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const [selectedInterest, setSelectedInterest] = useState("Cloud Solutions");
  const inputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Inquiry about Cloud Solutions",
    message: "",
    website: "", // Honeypot field
  });

  const navigate = useNavigate();


   const handleFocus = () => {
    inputRef.current.focus();
  };

   const handleServices = () => {
    navigate("/services");
  };

  const [loading, setLoading] = useState(false);

  const interests = [
    "IT Consulting",
    "Software Development",
    "Digital Marketing",
    "Mobile App Development",
    "Data Science",
    "Blockchain",
    "Cloud Solutions",
    "Other",
  ];

  // Mapping interests to default subject lines
  const interestToSubject = {
    "IT Consulting": "Inquiry about IT Consulting Services",
    "Software Development": "Inquiry about Software Development",
    "Digital Marketing": "Inquiry about Digital Marketing Strategies",
    "Mobile App Development": "Inquiry about Mobile App Development",
    "Data Science": "Inquiry about Data Science Solutions",
    "Blockchain": "Inquiry about Blockchain Technology",
    "Cloud Solutions": "Inquiry about Cloud Solutions",
    "Other": "General Inquiry",
  };

  // Update subject when selectedInterest changes
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      subject: interestToSubject[selectedInterest] || "General Inquiry",
    }));
  }, [selectedInterest]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error("Please fill all required fields!");
      return;
    }
    // Honeypot check: if filled, treat as spam
    if (formData.website) {
      return toast.error("Spam detected!");
    }

    setLoading(true);
    try {
      await sendContactMessage({
        ...formData,
        interest: selectedInterest,
      });
      toast.success("Message sent successfully!");
      setFormData({ 
        name: "", 
        email: "", 
        phone: "", 
        subject: interestToSubject["Cloud Solutions"], 
        message: "", 
        website: "", // reset honeypot
      });
      setSelectedInterest("Cloud Solutions");
    } catch (err) {
      toast.error("Failed to send message. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-16 overflow-hidden">
      {/* Background Pattern or Image */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src={HeroImg} 
          alt="Hero Background" 
          className="w-full h-full object-cover mix-blend-overlay"
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start lg:items-center">
        {/* Left Section */}
        <div className="space-y-6 lg:space-y-8 animate-fade-in">
          <span className="inline-block bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 text-xs sm:text-sm font-medium px-4 py-2 rounded-full mb-4 border border-cyan-500/30">
            🚀 Leading IT Solutions Provider
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-transparent">
            Transform Your Business with{" "}
            <span className="text-cyan-400">Innovative Technology</span>
          </h1>
          <p className="text-slate-300 mb-6 sm:mb-8 max-w-lg text-sm sm:text-base leading-relaxed">
            AKS GlobalTech delivers cutting-edge IT solutions that drive growth,
            enhance security, and optimize your digital infrastructure for the
            future. Partner with us to unlock your potential.
          </p>

          <div className="flex flex-wrap gap-4 mb-6 sm:mb-10">
            <button
              onClick={handleFocus}
              className="group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Get Started Now <span className="group-hover:translate-x-1 transition-transform ml-2">→</span>
            </button>
            <button
              onClick={handleServices}
              className="border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500/10 px-6 sm:px-8 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              Explore Services
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 lg:gap-10 text-center lg:text-left text-cyan-300">
            <div className="flex-1">
              <p className="text-3xl sm:text-4xl font-bold text-white mb-1">50+</p>
              <p className="text-xs sm:text-sm text-slate-400">Projects Completed</p>
            </div>
            <div className="flex-1">
              <p className="text-3xl sm:text-4xl font-bold text-white mb-1">98%</p>
              <p className="text-xs sm:text-sm text-slate-400">Client Satisfaction</p>
            </div>
            <div className="flex-1">
              <p className="text-3xl sm:text-4xl font-bold text-white mb-1">15+</p>
              <p className="text-xs sm:text-sm text-slate-400">Years Experience</p>
            </div>
          </div>
        </div>

        {/* Right Section - Enhanced Form Card */}
        <div className="w-full lg:w-auto animate-slide-up">
          <div className="bg-slate-800/80 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-cyan-800/30 relative overflow-hidden">
            {/* Decorative Element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full -translate-y-16 translate-x-16"></div>
            
            <h3 className="text-slate-100 mb-6 font-semibold text-lg sm:text-xl relative z-10">
              Let's Connect! I'm interested in...
            </h3>

            {/* Interest Buttons - Improved Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-6">
              {interests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => setSelectedInterest(interest)}
                  className={`px-3 sm:px-4 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                    selectedInterest === interest
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-cyan-500 shadow-lg"
                      : "text-slate-300 border-slate-600/50 hover:bg-cyan-500/10 hover:border-cyan-400/50"
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
               {/* Honeypot field */}
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                autoComplete="off"
                style={{ display: "none" }}
              />
              {/* Name Field */}
             
              <div>
                <label className="block text-xs sm:text-sm text-slate-400 mb-2 font-medium">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  ref={inputRef}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-slate-700/50 border border-slate-600/50 focus:border-cyan-400/70 text-white py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition-all duration-300 text-sm sm:text-base placeholder-slate-500"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-xs sm:text-sm text-slate-400 mb-2 font-medium">
                  Your Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="w-full bg-slate-700/50 border border-slate-600/50 focus:border-cyan-400/70 text-white py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition-all duration-300 text-sm sm:text-base placeholder-slate-500"
                  required
                />
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-xs sm:text-sm text-slate-400 mb-2 font-medium">
                  Your Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 1234567890"
                  className="w-full bg-slate-700/50 border border-slate-600/50 focus:border-cyan-400/70 text-white py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition-all duration-300 text-sm sm:text-base placeholder-slate-500"
                />
              </div>

              {/* Subject Field - Connected to Interest */}
              <div>
                <label className="block text-xs sm:text-sm text-slate-400 mb-2 font-medium flex items-center justify-between">
                  Subject / Service Inquiry * <span className="text-cyan-400 text-xs">(Auto-filled based on interest)</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g., Custom Software Development Quote"
                  className="w-full bg-slate-700/50 border border-slate-600/50 focus:border-cyan-400/70 text-white py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition-all duration-300 text-sm sm:text-base placeholder-slate-500"
                  required
                />
              </div>



              {/* Message Field */}
              <div>
                <label className="block text-xs sm:text-sm text-slate-400 mb-2 font-medium">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us more about your project..."
                  className="w-full bg-slate-700/50 border border-slate-600/50 focus:border-cyan-400/70 text-white py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition-all duration-300 resize-none text-sm sm:text-base placeholder-slate-500"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-xl flex items-center justify-center gap-2 font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed text-base"
              >
                <Send size={18} />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}