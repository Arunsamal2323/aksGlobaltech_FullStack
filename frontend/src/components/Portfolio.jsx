import React from "react";
import { ExternalLink, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

// Import local images
import aqua from "../assets/aqua.png";
import sbtc from "../assets/stbc.png";
import daonation from "../assets/daonation.png";

const projects = [
  {
    category: "Web3 eCommerce",
    title: "DAOnation (AI + Blockchain)",
    description:
      "Developed an AI-powered e-commerce platform integrated with blockchain-based donation features. Users can shop, donate using crypto wallets like MetaMask, and get smart product recommendations. Built with Django, React.js, Solidity, and Web3.js for seamless Web3 integration.",
    image: daonation,
    tags: ["Web3", "AI", "E-Commerce"],
    link: "https://daonation.ai/",
  },
  {
    category: "Water Treatment Solutions",
    title: "Pure Aqua Services",
    description:
      "Designed and developed a professional website for Pure Aqua Services, a water treatment and purification company. Showcased products like RO systems, water softeners, and industrial filtration units. Implemented a responsive design using React and Tailwind CSS.",
    image: aqua,
    tags: ["Water", "Treatment", "React"],
    link: "https://pureaquaservices.com/",
  },
  {
    category: "Trading & Distribution",
    title: "Sai Baisnabi Trading Corporation (SBTC)",
    description:
      "SBTC is a leading distributor and supplier of plumbing and mechanical products, based in Odisha, India. The company provides a wide array of industrial and consumer solutions including PVC pipes, MS/GI pipes, tanks, and fittings.",
    image: sbtc,
    tags: ["Trading", "B2B", "Corporate"],
    link: "https://sbtc.one/",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-500 font-semibold text-sm uppercase tracking-wider">
            Our Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 mb-6">
            Testimonials & Projects
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Explore how we've helped businesses achieve their goals through
            innovative technology solutions.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-64 flex items-center justify-center bg-gray-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-400 w-400 object-contain group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white font-semibold"
                  >
                    View Project
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="text-cyan-500 text-sm font-semibold mb-2">
                  {project.category}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-cyan-500 transition">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 bg-cyan-500 text-white px-8 py-4 rounded-lg font-medium hover:bg-cyan-600 transition shadow-lg hover:shadow-xl"
          >
            View All Projects
            <ChevronRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
