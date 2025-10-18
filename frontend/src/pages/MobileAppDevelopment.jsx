import React from "react";
import { useNavigate } from "react-router-dom";
import { Smartphone, Code, Layers, Rocket } from "lucide-react";

const MobileAppDevelopment = () => {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate("/contact");
  };

  const services = [
    {
      icon: <Smartphone size={40} />,
      title: "iOS & Android Development",
      desc: "Build robust native or cross-platform apps with top-notch performance and design.",
    },
    {
      icon: <Code size={40} />,
      title: "Custom App Solutions",
      desc: "Tailored mobile solutions for startups, enterprises, and everything in between.",
    },
    {
      icon: <Layers size={40} />,
      title: "UI/UX Design",
      desc: "Craft stunning, intuitive interfaces that enhance usability and customer satisfaction.",
    },
    {
      icon: <Rocket size={40} />,
      title: "App Launch & Support",
      desc: "From testing to deployment and maintenance — we ensure your app thrives post-launch.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white py-16 md:py-20 px-4 sm:px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* ---------- Page Header ---------- */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block bg-purple-900/30 text-purple-300 text-xs sm:text-sm font-medium px-4 py-1 rounded-full mb-4">
            Mobile App Excellence
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-snug">
            Build Powerful{" "}
            <span className="text-purple-400">Mobile Applications</span> that
            Inspire
          </h1>

          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            We design and develop high-performance mobile apps that deliver
            seamless experiences across iOS and Android platforms — helping your
            brand connect, engage, and grow.
          </p>
        </div>

        {/* ---------- Core Services ---------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {services.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-800/60 backdrop-blur-xl border border-purple-800/30 rounded-2xl p-6 text-center hover:bg-slate-800/80 hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center mb-4 text-purple-400">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ---------- Our Approach ---------- */}
        <div className="bg-slate-800/70 border border-purple-800/40 rounded-2xl p-6 sm:p-10 shadow-2xl mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-purple-400 mb-6 text-center">
            Our Development Approach
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 text-slate-300 text-sm sm:text-base">
            <div>
              <ul className="space-y-3 sm:space-y-4">
                <li>✔ Product strategy & wireframing</li>
                <li>✔ Scalable app architecture design</li>
                <li>✔ Native & hybrid app development</li>
                <li>✔ Continuous integration & testing</li>
              </ul>
            </div>
            <div>
              <ul className="space-y-3 sm:space-y-4">
                <li>✔ App store optimization (ASO)</li>
                <li>✔ Security-first development</li>
                <li>✔ Post-launch maintenance & updates</li>
                <li>✔ Analytics & performance optimization</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ---------- Call to Action ---------- */}
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-semibold mb-4">
            Ready to Build Your Dream App?
          </h3>
          <button
            onClick={handleRedirect}
            className="bg-purple-500 hover:bg-purple-600 text-white px-6 sm:px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            Get Free App Consultation →
          </button>
        </div>
      </div>
    </section>
  );
};

export default MobileAppDevelopment;
