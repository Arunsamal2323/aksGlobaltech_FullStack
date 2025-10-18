import React from "react";
import { useNavigate } from "react-router-dom";
import { Megaphone, TrendingUp, Globe, BarChart2 } from "lucide-react";

const DigitalMarketing = () => {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate("/contact");
  };

  const services = [
    {
      icon: <Megaphone size={40} />,
      title: "Social Media Marketing",
      desc: "Engage your audience through creative social campaigns on Facebook, Instagram, and LinkedIn.",
    },
    {
      icon: <TrendingUp size={40} />,
      title: "Search Engine Optimization",
      desc: "Boost visibility and drive organic traffic with our advanced SEO strategies.",
    },
    {
      icon: <Globe size={40} />,
      title: "Content Marketing",
      desc: "Build authority with quality blogs, articles, and video content tailored to your brand.",
    },
    {
      icon: <BarChart2 size={40} />,
      title: "Performance Analytics",
      desc: "Track your campaign success with data-driven reports and ROI-focused insights.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white py-16 md:py-20 px-4 sm:px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* ---------- Header Section ---------- */}
        <div className="text-center mb-12 md:mb-16 px-2">
          <span className="inline-block bg-cyan-900/30 text-cyan-300 text-xs sm:text-sm font-medium px-4 py-1 rounded-full mb-4">
            Digital Marketing Excellence
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-snug">
            Accelerate Your Brand with{" "}
            <span className="text-cyan-400">Digital Marketing Strategies</span>
          </h1>

          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            From SEO to social media, we craft powerful digital campaigns that
            attract, engage, and convert your target audience into loyal
            customers.
          </p>
        </div>

        {/* ---------- Core Services ---------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {services.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-800/60 backdrop-blur-xl border border-cyan-800/30 rounded-2xl p-6 text-center hover:bg-slate-800/80 hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center mb-4 text-cyan-400">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ---------- Strategic Approach ---------- */}
        <div className="bg-slate-800/70 border border-cyan-800/40 rounded-2xl p-6 sm:p-10 shadow-2xl mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-6 text-center">
            Our Strategic Approach
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 text-slate-300 text-sm sm:text-base">
            <div>
              <ul className="space-y-3 sm:space-y-4">
                <li>✔ Customized digital marketing roadmap</li>
                <li>✔ Competitor analysis & keyword research</li>
                <li>✔ Paid campaigns (Google Ads, Meta, LinkedIn)</li>
                <li>✔ Advanced SEO & backlink strategies</li>
              </ul>
            </div>
            <div>
              <ul className="space-y-3 sm:space-y-4">
                <li>✔ Social media branding & community growth</li>
                <li>✔ Conversion rate optimization (CRO)</li>
                <li>✔ Email automation & lead nurturing</li>
                <li>✔ Transparent reporting and ROI metrics</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ---------- Call to Action ---------- */}
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-semibold mb-4">
            Ready to Elevate Your Digital Presence?
          </h3>
          <button
            onClick={handleRedirect}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 sm:px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            Get Free Marketing Audit →
          </button>
        </div>
      </div>
    </section>
  );
};

export default DigitalMarketing;
