/** @format */


import {
  Briefcase,
  Users,
  Star,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Career = () => {

  const jobs = [
    {
      title: "Full Stack Developer",
      department: "Web Development",
      type: "Full-Time",
      location: "Bhubaneswar, India",
      description:
        "We’re seeking a skilled Full Stack Developer experienced in React, Node.js, and modern frameworks to build scalable web applications.",
    },
    {
      title: "Mobile App Developer",
      department: "Mobile Development",
      type: "Full-Time",
      location: "Remote / Bhubaneswar",
      description:
        "Looking for Android/iOS developers skilled in Flutter or React Native to create powerful mobile experiences.",
    },
    {
      title: "UI/UX Designer",
      department: "Design Team",
      type: "Full-Time",
      location: "Bhubaneswar, India",
      description:
        "Join our creative design team to craft user-centered digital experiences that inspire and engage users.",
    },
    {
      title: "Digital Marketing Executive",
      department: "Marketing",
      type: "Full-Time",
      location: "Bhubaneswar, India",
      description:
        "Help drive our digital presence by managing campaigns, SEO/SEM, and performance marketing strategies.",
    },
  ];


  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 text-white py-16 md:py-20 px-4 sm:px-6 md:px-16">
      <div className="max-w-6xl mx-auto space-y-16 md:space-y-20">
        {/* -------- Header Section -------- */}
        <div className="text-center px-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-cyan-400 leading-snug">
            Careers at AKS Globaltech
          </h1>
          <p className="text-slate-300 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
            Join a team that values innovation, collaboration, and growth. At
            <span className="text-cyan-400 font-semibold"> AKS Globaltech</span>
            , we empower our people to build meaningful technology solutions
            that make a global impact.
          </p>
        </div>

        {/* -------- Why Work With Us -------- */}
        <div className="bg-slate-800/70 border border-cyan-800/40 rounded-2xl p-6 sm:p-10 shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-8 text-center">
            Why Work With Us?
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 text-center text-slate-300">
            <div className="space-y-3">
              <Users size={36} className="mx-auto text-cyan-400" />
              <h3 className="text-lg sm:text-xl font-semibold">
                Collaborative Culture
              </h3>
              <p className="text-slate-400 text-sm">
                Work in a team-driven environment where your ideas matter and
                creativity thrives.
              </p>
            </div>

            <div className="space-y-3">
              <Star size={36} className="mx-auto text-cyan-400" />
              <h3 className="text-lg sm:text-xl font-semibold">
                Career Growth
              </h3>
              <p className="text-slate-400 text-sm">
                Learn, grow, and upskill with hands-on projects and mentorship
                from industry experts.
              </p>
            </div>

            <div className="space-y-3 sm:col-span-2 md:col-span-1">
              <CheckCircle size={36} className="mx-auto text-cyan-400" />
              <h3 className="text-lg sm:text-xl font-semibold">
                Global Exposure
              </h3>
              <p className="text-slate-400 text-sm">
                Work on international projects and experience diverse
                technologies and cultures.
              </p>
            </div>
          </div>
        </div>

        {/* -------- Job Openings -------- */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-8 text-center">
            Current Openings
          </h2>

          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {jobs.map((job, idx) => (
              <div
                key={idx}
                className="bg-slate-800/60 border border-cyan-700/30 rounded-2xl p-5 sm:p-6 hover:bg-slate-800/80 hover:shadow-lg transition-all duration-300">
                <h3 className="text-lg sm:text-xl font-semibold text-cyan-300 mb-2">
                  {job.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm mb-3">
                  {job.department} • {job.type} • {job.location}
                </p>
                <p className="text-slate-300 text-sm mb-4">{job.description}</p>
                <a
                  href={`mailto:info@aksglobaltech.com?subject=Job Application - ${job.title}`}
                  target="_blank"
                  className="bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg text-sm transition-all duration-300 hover:scale-105">
                  Apply Now →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* -------- Join Us Section -------- */}
        <div className="bg-slate-800/70 border border-cyan-800/40 rounded-2xl p-6 sm:p-10 text-center">
          <Briefcase size={48} className="mx-auto text-cyan-400 mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-4">
            Be a Part of Our Journey
          </h2>
          <p className="text-slate-300 max-w-3xl mx-auto mb-6 text-sm sm:text-base">
            At AKS Globaltech, we don’t just build technology — we build
            opportunities. Join us and shape the future of innovation with a
            passionate team that values your growth and creativity.
          </p>
          <button
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 sm:px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105">
            Submit Your Resume →
          </button>

          <div className="mt-8 sm:mt-10 text-slate-400 space-y-3 text-sm sm:text-base">
            <p className="flex justify-center items-center gap-2 flex-wrap">
              <MapPin size={18} /> Kendriya Vidyalaya No.3, Chandrasekharpur,
              Bhubaneswar, Odisha 751017
            </p>
            <p className="flex justify-center items-center gap-2">
              <Phone size={18} /> +91 9583632323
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

export default Career;
