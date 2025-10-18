import React, { useEffect, useState } from "react";
import { getInternshipPrograms, getInternshipProgramById } from "../../services/api";
import { toast } from "react-hot-toast";

export default function InternshipPrograms() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProgram, setSelectedProgram] = useState(null);

  // Fetch all internship programs
  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const res = await getInternshipPrograms();
        setPrograms(res.data.results);
         console.log("res",res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load internship programs.");
      } finally {
        setLoading(false);
      }
    };
    fetchPrograms();
  }, []);

  // Fetch single program details
  const handleViewDetails = async (id) => {
    try {
      const res = await getInternshipProgramById(id);
      setSelectedProgram(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load program details.");
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 text-white py-16 px-4 sm:px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-cyan-400 text-center">
          Internship Programs at AKS Globaltech
        </h1>

        {loading ? (
          <p className="text-center text-slate-300">Loading programs...</p>
        ) : programs.length === 0 ? (
          <p className="text-center text-slate-300">No internship programs available.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program) => (
              <div
                key={program.id}
                className="bg-slate-800/70 border border-cyan-700/40 rounded-xl p-6 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <h2 className="text-xl font-semibold text-cyan-400 mb-2">
                  {program.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 mb-4 line-clamp-3">
                  {program.description}
                </p>
                <button
                  onClick={() => handleViewDetails(program.id)}
                  className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Selected Program Modal */}
        {selectedProgram && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
            <div className="bg-slate-900 rounded-2xl p-6 max-w-lg w-full relative">
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 text-slate-300 hover:text-cyan-400 text-xl font-bold"
              >
                &times;
              </button>
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">
                {selectedProgram.title}
              </h2>
              <p className="text-slate-300 mb-4">{selectedProgram.description}</p>
              <p className="text-slate-400 text-sm">
                Duration: {selectedProgram.duration || "N/A"}
              </p>
              <p className="text-slate-400 text-sm">
                Stipend: {selectedProgram.stipend || "Unpaid"}
              </p>
              <a
                href={`mailto:info@aksglobaltech.com?subject=Internship Application - ${selectedProgram.title}`}
                className="mt-4 inline-block bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300"
              >
                Apply Now →
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
