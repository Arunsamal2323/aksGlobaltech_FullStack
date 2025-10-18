import React from "react";
import { useNavigate } from "react-router-dom";
import { Network, Lock, Coins, ShieldCheck, Cpu } from "lucide-react";

const BlockchainDevelopment = () => {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate("/contact");
  };

  const services = [
    {
      icon: <Network size={40} />,
      title: "Smart Contract Development",
      desc: "Build and deploy secure, self-executing smart contracts on Ethereum, Solana, or Polygon.",
    },
    {
      icon: <Coins size={40} />,
      title: "Crypto Wallet & Exchange Solutions",
      desc: "Develop scalable wallet apps and trading platforms with advanced encryption and user control.",
    },
    {
      icon: <Lock size={40} />,
      title: "Decentralized Apps (DApps)",
      desc: "Empower your users with secure and transparent decentralized applications for any industry.",
    },
    {
      icon: <Cpu size={40} />,
      title: "Blockchain Integration",
      desc: "Integrate blockchain technology into existing systems for transparency, automation, and trust.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        
        {/* -------- Page Header -------- */}
        <div className="text-center mb-16">
          <span className="inline-block bg-emerald-900/30 text-emerald-300 text-sm font-medium px-4 py-1 rounded-full mb-4">
            Blockchain Innovation
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-snug">
            Build the Future with{" "}
            <span className="text-emerald-400">Blockchain Technology</span>
          </h1>

          <p className="text-slate-300 max-w-2xl mx-auto text-sm md:text-base">
            From smart contracts to decentralized ecosystems, we create secure,
            scalable blockchain solutions that power the next generation of
            digital trust.
          </p>
        </div>

        {/* -------- Core Services -------- */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20">
          {services.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-800/60 backdrop-blur-xl border border-emerald-800/30 rounded-2xl p-6 text-center hover:bg-slate-800/80 transition-all duration-300 hover:scale-[1.03]"
            >
              <div className="flex justify-center mb-4 text-emerald-400">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* -------- About Our Approach -------- */}
        <div className="bg-slate-800/70 border border-emerald-800/40 rounded-2xl p-8 md:p-10 shadow-2xl mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-emerald-400 mb-8 text-center">
            Our Blockchain Development Approach
          </h2>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-slate-300 text-sm md:text-base">
            <ul className="space-y-3">
              <li>✔ Blockchain consulting & use-case design</li>
              <li>✔ Smart contract architecture & auditing</li>
              <li>✔ NFT marketplace & DeFi platform development</li>
              <li>✔ Private and public blockchain setup</li>
            </ul>
            <ul className="space-y-3">
              <li>✔ Tokenomics & blockchain integration</li>
              <li>✔ Web3 & API connectivity</li>
              <li>✔ Enterprise blockchain solutions</li>
              <li>✔ Ongoing maintenance & upgrades</li>
            </ul>
          </div>
        </div>

        {/* -------- Call to Action -------- */}
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-semibold mb-6">
            Ready to Transform with Blockchain?
          </h3>
          <button
            onClick={handleRedirect}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 md:px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            Get Free Blockchain Consultation →
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlockchainDevelopment;
