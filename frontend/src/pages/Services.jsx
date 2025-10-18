import React, { useEffect, useState } from "react";
import { Cpu, Smartphone, Globe, Database, TrendingUp, Bitcoin } from "lucide-react";
import { getServices } from "../services/api";
import { toast } from "react-hot-toast";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await getServices();
        // Adjust according to your API response
        // e.g., res.data or res.data.results
        setServices(res.data.results || res.data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load services");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Map icon dynamically based on title
  const getIcon = (title) => {
    switch (title.toLowerCase()) {
      case "it consulting":
        return <Cpu size={28} className="text-cyan-400" />;
      case "software development":
        return <Globe size={28} className="text-cyan-400" />;
      case "digital marketing":
        return <TrendingUp size={28} className="text-cyan-400" />;
      case "mobile app development":
        return <Smartphone size={28} className="text-cyan-400" />;
      case "data science":
        return <Database size={28} className="text-cyan-400" />;
      case "blockchain development":
        return <Bitcoin size={28} className="text-cyan-400" />;
      default:
        return <Globe size={28} className="text-cyan-400" />;
    }
  };

  return (
    <section className="bg-slate-900 py-16 sm:py-20 px-4 sm:px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <span className="inline-block bg-cyan-900/30 text-cyan-300 text-xs sm:text-sm font-medium px-4 py-1 rounded-full mb-4">
          Our Services
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          What We Offer
        </h2>
        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
          At AKS Globaltech, we provide a wide range of IT services to help your
          business grow and stay competitive in the digital world.
        </p>
      </div>

      {loading ? (
        <p className="text-center text-slate-300">Loading services...</p>
      ) : services.length === 0 ? (
        <p className="text-center text-slate-300">No services available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-slate-800/70 rounded-2xl p-6 hover:scale-105 transition-transform duration-300 shadow-lg border border-cyan-800/40"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-cyan-900/30 mb-4">
                {getIcon(service.title)}
              </div>
              <h3 className="text-xl font-semibold text-cyan-400 mb-2">
                {service.title}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">{service.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
