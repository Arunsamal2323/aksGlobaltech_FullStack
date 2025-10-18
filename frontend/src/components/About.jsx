import { Award, Users, Target, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: "20+", label: "Skilled Professionals" },
  { icon: Award, value: "15+", label: "Global Partnerships" },
  { icon: Target, value: "99.9%", label: "Project Success Rate" },
  { icon: TrendingUp, value: "300%", label: "Client Business Growth" },
];

const values = [
  {
    title: "Innovation First",
    description:
      "We constantly explore and implement emerging technologies to deliver modern, scalable, and high-performance solutions for our clients.",
  },
  {
    title: "Client-Centric Approach",
    description:
      "We focus on understanding your business goals and craft solutions that create measurable impact and long-term success.",
  },
  {
    title: "Commitment to Quality",
    description:
      "From concept to deployment, every project undergoes strict quality checks to ensure precision, reliability, and excellence.",
  },
  {
    title: "Transparency & Trust",
    description:
      "We maintain complete transparency at every stage of your project with clear communication and regular updates.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* About Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <span className="text-cyan-500 font-semibold text-sm uppercase tracking-wider">
              About AKS GlobalTech
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 mb-6">
              Driving Digital Excellence with Innovation and Integrity
            </h2>
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              AKS GlobalTech is a technology-driven company specializing in custom software development, cloud solutions, cybersecurity, and data analytics. With over 15 years of experience, we empower businesses to achieve digital transformation with precision and performance.
            </p>
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              Our dedicated team of engineers, developers, and analysts works closely with clients across industries—helping startups, SMEs, and enterprises achieve their technology goals efficiently and effectively.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              We believe in delivering value through innovation, collaboration, and excellence, ensuring every project aligns with our clients’ business vision and drives measurable success.
            </p>
          </div>

          {/* Stats Boxes */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-cyan-50 p-6 rounded-2xl border border-cyan-100 text-center shadow-sm hover:shadow-md transition">
                  <div className="text-4xl font-bold text-cyan-500 mb-2">15+</div>
                  <div className="text-slate-700 font-medium">Years of Experience</div>
                </div>
                <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 text-center shadow-sm hover:shadow-md transition">
                  <div className="text-4xl font-bold text-purple-500 mb-2">60+</div>
                  <div className="text-slate-700 font-medium">Successful Projects</div>
                </div>
              </div>
              <div className="space-y-6 mt-12">
                <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 text-center shadow-sm hover:shadow-md transition">
                  <div className="text-4xl font-bold text-orange-500 mb-2">25+</div>
                  <div className="text-slate-700 font-medium">Active Clients</div>
                </div>
                <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-center shadow-sm hover:shadow-md transition">
                  <div className="text-4xl font-bold text-green-500 mb-2">98%</div>
                  <div className="text-slate-700 font-medium">Client Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-cyan-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl shadow hover:shadow-lg transition border border-slate-100"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-100 rounded-full mb-4">
                  <Icon className="text-cyan-500" size={28} />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Our Core Values
            </h3>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Values that define our culture and drive our success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 hover:bg-slate-50 hover:shadow-lg transition border border-slate-100"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl">
                  {index + 1}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">
                  {value.title}
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
