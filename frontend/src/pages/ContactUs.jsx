import React, { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { sendContactMessage } from "../services/api";
import {toast} from 'react-hot-toast'
import ContactImg from "../assets/hero.png";

const services = [
  "IT Consulting",
  "Software Development",
  "Digital Marketing",
  "Data Science",
  "Mobile App Development",
  "Blockchain Development",
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    website:""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
     // Honeypot check: if filled, treat as spam
        if (formData.website) {
          return toast.error("Spam detected!");
        }
    

    try {
      await sendContactMessage({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.service,
        message: formData.message,
      });
      toast.success("Your message has been sent successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className=" relative min-h-screen bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 text-white py-16 md:py-20 px-4 sm:px-6 md:px-16">
      
       <div className="absolute inset-0 opacity-10 pointer-events-none">
              <img 
                src={ContactImg} 
                alt="Hero Background" 
                className="w-full h-full object-cover mix-blend-overlay"
              />
            </div>
      <div className="max-w-7xl mx-auto">
        {/* -------- Header Section -------- */}
        <div className="text-center mb-12 md:mb-16 px-2">
          <span className="inline-block bg-cyan-900/30 text-cyan-300 text-xs sm:text-sm font-medium px-4 py-1 rounded-full mb-4">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-snug">
            Contact <span className="text-cyan-400">AKS Globaltech</span>
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            We'd love to hear from you! Whether you’re looking for IT solutions,
            career opportunities, or partnerships — our team is here to help.
          </p>
        </div>

        {/* -------- Contact Info & Form -------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-16">
          {/* Contact Details */}
          <div className="space-y-6 bg-slate-800/70 border border-cyan-800/40 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-cyan-400 mb-4">
              Get in Touch With Us
            </h2>
            <div className="space-y-5 text-slate-300 text-sm sm:text-base">
              <p className="flex items-start gap-3">
                <MapPin className="text-cyan-400 mt-1 flex-shrink-0" size={20} />
                Kendriya Vidyalaya No.3, Chandrasekharpur, Bhubaneswar, Odisha 751017
              </p>
              <p className="flex items-center gap-3">
                <Phone className="text-cyan-400 flex-shrink-0" size={20} />
                +91 9583632323
              </p>
              <p className="flex items-center gap-3">
                <Mail className="text-cyan-400 flex-shrink-0" size={20} />
                info@aksglobaltech.com
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-800/70 border border-cyan-800/40 rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-semibold text-cyan-400 mb-4">
              Send Us a Message
            </h2>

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
              <div>
                <label className="block text-sm mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full bg-slate-900/50 border border-cyan-700/40 rounded-lg px-4 py-2 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-slate-900/50 border border-cyan-700/40 rounded-lg px-4 py-2 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full bg-slate-900/50 border border-cyan-700/40 rounded-lg px-4 py-2 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              {/* Services Dropdown */}
              <div>
                <label className="block text-sm mb-2">Interested Services *</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-cyan-700/40 rounded-lg px-4 py-2 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-500"
                  required
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service, idx) => (
                    <option key={idx} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2">Message *</label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full bg-slate-900/50 border border-cyan-700/40 rounded-lg px-4 py-2 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-500 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 w-full hover:scale-105"
              >
                <Send size={18} /> {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>

        {/* -------- Google Map -------- */}
        <div className="rounded-2xl overflow-hidden border border-cyan-800/40 shadow-2xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3556.2282047005624!2d85.82808607501144!3d20.327281581152256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470ded94daab564b%3A0x6262708aea47ede6!2sAKS%20Globaltech!5e1!3m2!1sen!2sin!4v1760349976373!5m2!1sen!2sin"
            width="100%"
            height="500"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="AKS Globaltech Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
