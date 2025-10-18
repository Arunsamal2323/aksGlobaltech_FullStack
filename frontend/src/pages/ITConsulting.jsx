import React from "react";
import { Lightbulb, Users, BarChart3, Globe } from "lucide-react";

const ITConsulting = () => {
  const highlights = [
    {
      icon: <Lightbulb size={40} />,
      title: "Digital Transformation",
      desc: "Leverage modern technologies to optimize processes and enhance customer experience.",
    },
    {
      icon: <Users size={40} />,
      title: "Technology Strategy",
      desc: "We align your IT roadmap with your business goals for long-term growth.",
    },
    {
      icon: <BarChart3 size={40} />,
      title: "Process Optimization",
      desc: "Improve efficiency with data-driven insights and workflow automation.",
    },
    {
      icon: <Globe size={40} />,
      title: "Global IT Support",
      desc: "Reliable consulting and infrastructure management across multiple regions.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white py-16 md:py-20 px-4 sm:px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* ---------- Page Header ---------- */}
        <div className="text-center mb-12 md:mb-16 px-2">
          <span className="inline-block bg-cyan-900/30 text-cyan-300 text-xs sm:text-sm font-medium px-4 py-1 rounded-full mb-4">
            Expert IT Consulting Services
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-snug">
            Empower Your Business with{" "}
            <span className="text-cyan-400">Strategic IT Consulting</span>
          </h1>

          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            We help organizations transform technology into a growth enabler.
            Our IT consulting services guide you through every step — from
            strategy to implementation — ensuring measurable results.
          </p>
        </div>

        {/* ---------- Consulting Highlights ---------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {highlights.map((item, idx) => (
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

        {/* ---------- Why Choose Us ---------- */}
        <div className="bg-slate-800/70 border border-cyan-800/40 rounded-2xl p-6 sm:p-10 shadow-2xl mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-6 text-center">
            Why Choose Our IT Consulting?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 text-slate-300 text-sm sm:text-base">
            <div>
              <ul className="space-y-3 sm:space-y-4">
                <li>✔ Proven expertise in IT transformation projects</li>
                <li>✔ Tailored strategies to fit your business model</li>
                <li>✔ Hands-on guidance from certified professionals</li>
                <li>✔ Continuous support and performance tracking</li>
              </ul>
            </div>
            <div>
              <ul className="space-y-3 sm:space-y-4">
                <li>✔ Focus on ROI-driven outcomes</li>
                <li>✔ Cloud, AI, and cybersecurity advisory</li>
                <li>✔ Risk assessment and compliance solutions</li>
                <li>✔ Seamless integration with your existing IT setup</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ---------- Call to Action ---------- */}
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-semibold mb-4">
            Let’s Build Your IT Strategy for the Future
          </h3>
          <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 sm:px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105">
            Get Free Consultation →
          </button>
        </div>
      </div>
    </section>
  );
};

export default ITConsulting;
