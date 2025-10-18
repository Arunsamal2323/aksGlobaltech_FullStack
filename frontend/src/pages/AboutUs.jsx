import React from "react";
import { useNavigate } from "react-router-dom";
import { Target, Globe, Mail, MapPin, Phone } from "lucide-react";

const AboutUs = () => {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate("/contact");
  };

  const team = [
    {
      name: "Arun Kumar Samal",
      role: "Founder & CEO",
      description:
        "A visionary leader with over 15 years of experience in software engineering, IT strategy, and business innovation, driving AKS GlobalTech’s growth and excellence.",
      initials: "AS",
    },
    {
      name: "Rahul Kumar",
      role: "Full Stack Developer",
      description:
        "An experienced full stack engineer specializing in Django, React, and scalable API-driven systems — delivering robust, secure, and high-performance solutions.",
      initials: "RK",
    },
    {
      name: "Amit Verma",
      role: "Mobile App Developer",
      description:
        "A passionate Android and iOS developer with expertise in React Native and cross-platform mobile solutions.",
      initials: "AV",
    },
    {
      name: "Kiran Mehta",
      role: "Web & Blockchain Developer",
      description:
        "A web and Web3 developer skilled in smart contracts, decentralized applications, and full-stack integrations.",
      initials: "KM",
    },
    {
      name: "Sneha Nair",
      role: "UI/UX Designer",
      description:
        "A creative designer crafting intuitive and visually compelling user experiences for web and mobile platforms.",
      initials: "SN",
    },
    {
      name: "Rahul Agarwal",
      role: "Marketing Strategist",
      description:
        "A growth-focused marketing professional driving brand visibility, client engagement, and global outreach.",
      initials: "RA",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 text-white py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto space-y-20">

        {/* About Section */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-cyan-400">About Us</h1>
          <p className="text-slate-300 max-w-4xl mx-auto leading-relaxed">
            <strong>AKS GlobalTech</strong> is a trusted IT solutions provider based in India,
            specializing in enterprise software, web and mobile app development, data analytics,
            digital marketing, and IT infrastructure management. We help businesses leverage
            technology to achieve digital transformation and long-term growth.
          </p>
          <p className="text-slate-400 max-w-4xl mx-auto mt-4">
            With a client-first approach, our dedicated experts deliver customized and scalable
            software solutions designed to enhance operational efficiency and accelerate business outcomes.
            Since our establishment in 2024, we’ve built lasting partnerships with clients across industries worldwide.
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="bg-slate-800/70 border border-cyan-800/40 rounded-2xl p-10 shadow-2xl">
          <h2 className="text-3xl font-bold text-cyan-400 mb-8 text-center">Why Choose AKS GlobalTech?</h2>
          <div className="grid md:grid-cols-2 gap-8 text-slate-300">
            <ul className="space-y-3">
              <li>✔ ISO 20000 Certified — Excellence in IT Service Management</li>
              <li>✔ CMMI Level 3 Compliant — Proven process maturity and delivery standards</li>
              <li>✔ Google & AWS Partner — Expertise in cloud and digital transformation</li>
              <li>✔ Transparent Project Management — Agile methodologies for efficient delivery</li>
            </ul>
            <ul className="space-y-3">
              <li>✔ English-Proficient Teams — Seamless global communication</li>
              <li>✔ PMP-Certified Project Managers — Strong leadership and execution</li>
              <li>✔ 24/7 Support — Reliable assistance with proactive monitoring</li>
            </ul>
          </div>
          <p className="text-slate-400 text-center mt-8">
            Our mission is simple — deliver cutting-edge solutions that combine innovation, performance,
            and reliability to help our clients stay ahead in a rapidly evolving digital world.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-slate-800/70 border border-cyan-700/30 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Target className="text-cyan-400" size={28} />
              <h3 className="text-2xl font-bold text-cyan-400">Our Vision</h3>
            </div>
            <p className="text-slate-300">
              To become a globally recognized technology partner, empowering businesses through
              innovation, automation, and digital transformation while maintaining our core values
              of integrity, quality, and commitment.
            </p>
          </div>

          <div className="bg-slate-800/70 border border-cyan-700/30 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="text-cyan-400" size={28} />
              <h3 className="text-2xl font-bold text-cyan-400">Our Mission</h3>
            </div>
            <p className="text-slate-300">
              To deliver high-quality, scalable, and cost-effective IT solutions that simplify
              business operations, strengthen digital presence, and drive measurable success for our clients.
            </p>
          </div>
        </div>

        {/* Meet Our Team */}
        <div>
          <h2 className="text-3xl font-bold text-cyan-400 mb-10 text-center">Meet Our Team</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-slate-800/60 border border-cyan-700/30 rounded-2xl p-6 text-center hover:bg-slate-800/80 transition"
              >
                <div className="w-16 h-16 mx-auto flex items-center justify-center bg-cyan-500/30 text-cyan-300 text-2xl font-bold rounded-full mb-4">
                  {member.initials}
                </div>
                <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                <p className="text-cyan-400 text-sm mb-2">{member.role}</p>
                {member.description && (
                  <p className="text-slate-400 text-xs">{member.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-slate-800/70 border border-cyan-800/40 rounded-2xl p-10 shadow-2xl text-center">
          <h2 className="text-3xl font-bold text-cyan-400 mb-4">Let’s Build Something Great Together</h2>
          <p className="text-slate-300 mb-6">
            Have a project in mind? Get in touch with our experts and discover how
            <strong> AKS GlobalTech </strong> can accelerate your digital journey.
          </p>
          <button
            onClick={handleRedirect}
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 rounded-lg font-medium transition"
          >
            Contact Us →
          </button>

          <div className="mt-10 text-slate-400 space-y-3">
            <p className="flex justify-center items-center gap-2">
              <MapPin size={18} /> Chandrasekharpur, Bhubaneswar, Odisha 751017
            </p>
            <p className="flex justify-center items-center gap-2">
              <Phone size={18} /> +91 95836 32323
            </p>
            <p className="flex justify-center items-center gap-2">
              <Mail size={18} /> info@aksglobaltech.com
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
