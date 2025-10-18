import React, { useState } from "react";
import { ExternalLink } from "lucide-react";

// ✅ Import project images
import aqua from "../assets/aqua.png";
import sbtc from "../assets/stbc.png";
import daonation from "../assets/daonation.png";
import loans from "../assets/loans.png";
import aksloan from "../assets/aksloan.png";
import zippy from "../assets/zippy.png";

const allProjects = [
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
  {
    category: "E-Commerce",
    title: "ZippyGro Ecommerce",
    description:
      "The website highlights ZippyGro as a trusted e-commerce platform delivering quality products and exceptional service to its customers across India.",
    image: zippy,
    tags: ["E-Commerce", "Retail", "B2C"],
    link: "https://zippygro.com/",
  },
  {
    category: "Loans & Financial Services",
    title: "AM Group",
    description:
      "AM Group is a diversified business conglomerate based in Odisha, India. Their operations span multiple sectors including real estate, automobiles, retail, and financial services.",
    image: loans,
    tags: ["Finance", "Corporate", "Loans"],
    link: "https://amgroup.org.in/",
  },
  {
    category: "Loans & Financial Services",
    title: "AKS Loans",
    description:
      "AKS Loans is a financial services provider based in Bhubaneswar, Odisha, offering a range of loan products tailored to individual and business needs.",
    image: aksloan,
    tags: ["Personal Loans", "B2C", "Car Loans"],
    link: "https://www.aksloans.com/",
  },
];

export default function Projects() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white py-16 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* -------- Header -------- */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block bg-cyan-900/30 text-cyan-300 text-xs sm:text-sm font-medium px-4 py-1 rounded-full mb-3">
            Our Completed Projects
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Innovative{" "}
            <span className="text-cyan-400">Technology Solutions</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            A showcase of our top-tier work — blending creativity, performance,
            and technology to help businesses grow faster in the digital world.
          </p>
        </div>

        {/* -------- Projects Grid -------- */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {allProjects.map((project, index) => {
            const isExpanded = expandedIndex === index;
            const truncatedDescription =
              project.description.length > 120
                ? project.description.slice(0, 120) + "..."
                : project.description;

            return (
              <div
                key={index}
                className="group bg-slate-800/70 border border-cyan-800/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-44 sm:h-52 md:h-56 w-full overflow-hidden bg-slate-900/40">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent opacity-0 group-hover:opacity-100 flex items-end justify-center p-4 sm:p-6 transition-opacity">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-white font-medium hover:text-cyan-400 transition"
                    >
                      View Project <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  <p className="text-cyan-400 text-xs sm:text-sm font-medium mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold mb-2 text-white group-hover:text-cyan-400 transition">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm mb-4 leading-relaxed">
                    {isExpanded ? project.description : truncatedDescription}
                    {project.description.length > 120 && (
                      <button
                        onClick={() => toggleExpand(index)}
                        className="ml-1 text-cyan-400 font-medium hover:underline focus:outline-none"
                      >
                        {isExpanded ? "Read Less" : "Read More"}
                      </button>
                    )}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-700/50 text-slate-200 text-[11px] sm:text-xs px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* -------- Call to Action -------- */}
        <div className="text-center mt-16 sm:mt-20">
          <h3 className="text-xl sm:text-2xl font-semibold mb-4">
            Want to build your next big project with us?
          </h3>
          <a
            href="/contact"
            className="inline-block bg-cyan-500 hover:bg-cyan-600 text-white text-sm sm:text-base px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium transition shadow-lg hover:shadow-xl"
          >
            Let’s Collaborate →
          </a>
        </div>
      </div>
    </section>
  );
}
