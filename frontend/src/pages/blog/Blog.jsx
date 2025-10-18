import { useNavigate } from "react-router-dom";
import { PenTool, Calendar, ArrowRight, Tag } from "lucide-react";
import {getBlogs} from '../../services/api'
import { useEffect, useState } from "react";

const Blog = () => {
  const navigate = useNavigate();
  const [blog, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogs()
      .then((res) => {
        setBlogs(res.data); // store fetched blogs
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleRedirect = () => {
    navigate("/contact");
  };
   const handleReadMore = (slug) => {
    navigate(`/blog/${slug}`); // navigate to detail page
  };

  const blogs = [
    {
      title: "The Future of AI and Data Science in Business",
      date: "October 10, 2025",
      category: "AI & Data Science",
      excerpt:
        "Discover how artificial intelligence and data-driven insights are reshaping industries, empowering smarter business decisions, and driving innovation worldwide.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    }
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white py-16 md:py-20 px-4 sm:px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* -------- Page Header -------- */}
        <div className="text-center mb-14 md:mb-16">
          <span className="inline-block bg-sky-900/30 text-sky-300 text-sm font-medium px-4 py-1 rounded-full mb-4">
            Our Blog
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-snug">
            Insights, Trends &{" "}
            <span className="text-sky-400">Tech Innovations</span>
          </h1>

          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
            Stay updated with the latest industry insights, technology updates,
            and expert perspectives from AKS Globaltech’s thought leaders.
          </p>
        </div>

        {/* -------- Featured Blog -------- */}
        <div className="bg-slate-800/70 border border-sky-800/40 rounded-2xl overflow-hidden mb-20 shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <img
            src={blogs[0].image}
            alt={blogs[0].title}
            className="w-full h-56 sm:h-72 md:h-80 object-cover"
          />
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-sky-400 text-sm mb-2">
              <Calendar size={16} />
              <span>{blogs[0].date}</span>
              <span>•</span>
              <Tag size={16} />
              <span>{blogs[0].category}</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4">
              {blogs[0].title}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mb-6">
              {blogs[0].excerpt}
            </p>
            <button
              className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded-lg transition-all duration-300 hover:scale-105"
            >
              Read More →
            </button>
          </div>
        </div>

        {/* -------- Blog Grid -------- */}
      <div className="max-w-7xl mx-auto">
        {/* -------- Blog Grid -------- */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mb-20">
          {blog.map((post, idx) => (
            <div
              key={idx}
              className="bg-slate-800/60 border border-sky-800/30 rounded-2xl overflow-hidden hover:bg-slate-800/80 transition-all duration-300 hover:scale-[1.02] group"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-40 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-3 text-sky-400 text-xs sm:text-sm mb-2">
                  <Calendar size={14} />
                  <span>{new Date(post.created_at).toLocaleDateString()}</span>
                  <span>•</span>
                  <Tag size={14} />
                  <span>{post.category?.name}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{post.excerpt}</p>
                <button
                  onClick={() => handleReadMore(post.slug)}
                  className="text-sky-400 text-sm font-medium hover:underline flex items-center gap-1"
                >
                  Read More <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
   

        {/* -------- CTA Section -------- */}
        <div className="text-center bg-slate-800/70 border border-sky-800/40 rounded-2xl p-8 sm:p-10 shadow-2xl">
          <PenTool size={48} className="mx-auto text-sky-400 mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-sky-400 mb-4">
            Want to Contribute or Collaborate?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-6 text-sm sm:text-base">
            Share your ideas, write guest posts, or collaborate on industry
            research with AKS Globaltech. We’d love to hear from you!
          </p>
          <button
                            onClick={handleRedirect}
            className="bg-sky-500 hover:bg-sky-600 text-white px-6 sm:px-8 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            Contact Us →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
