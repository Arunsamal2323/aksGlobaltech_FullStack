import React from "react";
import { Code, Rocket, Cpu, ShieldCheck, Settings } from "lucide-react";

export default function SoftwareDevelopment() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white py-16 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* -------- Page Header -------- */}
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Custom <span className="text-cyan-400">Software Development</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Transform your business with tailor-made software solutions designed
            to enhance productivity, scalability, and user experience.
          </p>
        </div>

        {/* -------- Why Choose Us -------- */}
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 mb-16">
          {[
            {
              icon: <Code size={36} />,
              title: "Full-Stack Expertise",
              desc: "From front-end to back-end, we build complete solutions using modern frameworks like React, Node.js, and Python.",
            },
            {
              icon: <ShieldCheck size={36} />,
              title: "Secure & Scalable",
              desc: "Our software solutions are built with robust security measures and cloud-ready scalability to handle growth effortlessly.",
            },
            {
              icon: <Rocket size={36} />,
              title: "Agile Development",
              desc: "We follow agile methodologies ensuring flexibility, faster delivery, and continuous improvement during the project lifecycle.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-800/60 border border-cyan-700/30 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-cyan-800/30 transition flex flex-col"
            >
              <div className="text-cyan-400 mb-4 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 text-cyan-300 text-center">
                {item.title}
              </h3>
              <p className="text-slate-400 text-sm text-center">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* -------- Our Development Process -------- */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10">
            Our <span className="text-cyan-400">Development Process</span>
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 text-center">
            {[
              { step: "1", title: "Requirement Analysis", icon: <Settings size={28} /> },
              { step: "2", title: "Design & Prototype", icon: <Cpu size={28} /> },
              { step: "3", title: "Development & Testing", icon: <Code size={28} /> },
              { step: "4", title: "Deployment & Support", icon: <Rocket size={28} /> },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-800/60 border border-cyan-700/30 rounded-2xl p-5 sm:p-6 shadow-md hover:bg-slate-800/80 hover:shadow-cyan-700/20 transition flex flex-col items-center"
              >
                <div className="text-cyan-400 mb-3">{item.icon}</div>
                <p className="text-cyan-300 text-lg font-semibold mb-2">{item.title}</p>
                <p className="text-slate-400 text-sm">
                  Step {item.step} of our client-centered approach ensures precision and quality.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* -------- Call to Action -------- */}
        <div className="text-center mt-12 sm:mt-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-snug">
            Ready to Build Something <span className="text-cyan-400">Amazing?</span>
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-6 sm:mb-8 text-sm sm:text-base">
            Let’s discuss how our software development experts can bring your vision to life with modern, secure, and scalable technology.
          </p>
          <a
            href="/contact"
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold transition shadow-md hover:shadow-cyan-700/30"
          >
            Get in Touch →
          </a>
        </div>
      </div>
    </section>
  );
}
