import React from "react";
import { useNavigate } from "react-router-dom";
import { Brain, BarChart3, Database, LineChart } from "lucide-react";

const DataScience = () => {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate("/contact");
  };

  const services = [
    {
      icon: <BarChart3 size={40} />,
      title: "Data Analytics & Visualization",
      desc: "Turn raw data into actionable insights with interactive dashboards and visual storytelling.",
    },
    {
      icon: <Brain size={40} />,
      title: "AI & Machine Learning",
      desc: "Leverage predictive models and AI algorithms to make smarter, faster business decisions.",
    },
    {
      icon: <Database size={40} />,
      title: "Big Data Engineering",
      desc: "Build scalable data pipelines and warehouses for reliable, real-time analytics.",
    },
    {
      icon: <LineChart size={40} />,
      title: "Business Intelligence",
      desc: "Empower teams with BI tools and automated reporting for data-driven growth.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white py-16 md:py-20 px-4 sm:px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* ---------- Header Section ---------- */}
        <div className="text-center mb-12 md:mb-16 px-2">
          <span className="inline-block bg-indigo-900/30 text-indigo-300 text-xs sm:text-sm font-medium px-4 py-1 rounded-full mb-4">
            Data Science Expertise
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-snug">
            Unlock the Power of{" "}
            <span className="text-indigo-400">Data-Driven Insights</span>
          </h1>

          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            We help businesses transform raw data into intelligence through
            analytics, AI, and automation — driving smarter strategies and
            measurable results.
          </p>
        </div>

        {/* ---------- Services Grid ---------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {services.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-800/60 backdrop-blur-xl border border-indigo-800/30 rounded-2xl p-6 text-center hover:bg-slate-800/80 hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center mb-4 text-indigo-400">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ---------- Our Process ---------- */}
        <div className="bg-slate-800/70 border border-indigo-800/40 rounded-2xl p-6 sm:p-10 shadow-2xl mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-indigo-400 mb-6 text-center">
            Our Data Science Approach
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 text-slate-300 text-sm sm:text-base">
            <div>
              <ul className="space-y-3 sm:space-y-4">
                <li>✔ Data collection & preprocessing</li>
                <li>✔ Exploratory data analysis (EDA)</li>
                <li>✔ Model design, training & evaluation</li>
                <li>✔ Predictive & prescriptive analytics</li>
              </ul>
            </div>
            <div>
              <ul className="space-y-3 sm:space-y-4">
                <li>✔ Data pipeline automation</li>
                <li>✔ Integration with BI tools</li>
                <li>✔ Cloud & edge deployment (AWS, Azure, GCP)</li>
                <li>✔ Continuous monitoring & optimization</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ---------- Call to Action ---------- */}
        <div className="text-center">
          <h3 className="text-xl sm:text-2xl font-semibold mb-4">
            Ready to Harness the Power of Data?
          </h3>
          <button
            onClick={handleRedirect}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 sm:px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            Get Free Data Consultation →
          </button>
        </div>
      </div>
    </section>
  );
};

export default DataScience;
