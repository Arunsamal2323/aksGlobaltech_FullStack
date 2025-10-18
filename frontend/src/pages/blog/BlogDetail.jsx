import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlog } from '../../services/api';
import { Clock, User, Tag, ChevronLeft, Share2 } from 'lucide-react';

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlog(slug)
      .then((res) => {
        setBlog(res.data);
        console.log("data:", res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="text-center py-20 text-indigo-200 animate-pulse">Loading...</div>
    </div>
  );
  if (!blog) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="text-center py-20 text-red-300">Blog not found</div>
    </div>
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden">
      {/* Hero Image Overlay */}
      {blog.image && (
        <div className="relative h-96 w-full overflow-hidden">
          <img 
            src={blog.image} 
            alt={blog.title} 
            className="w-full h-full object-cover brightness-50" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-2xl">{blog.title}</h1>
            <div className="flex items-center text-indigo-200 text-sm space-x-6">
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                <User size={16} />
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                <Clock size={16} />
                <span>{formatDate(blog.created_at)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <section className="relative z-10 -mt-16 pb-20 p-4  sm:px-6 md:px-16">
        <div className="max-w-4xl mx-auto my-8">
          {/* Back Button */}
          {/* <Link 
            to="/blog" 
            className="flex items-center gap-2 mb-8 text-indigo-300 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
            <span>Back to Blogs</span>
          </Link> */}

          {/* Content Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-white/20 shadow-2xl">
            {blog.variant?.description ? (
              <div className="prose prose-invert prose-lg max-w-none prose-headings:text-indigo-200 prose-p:text-gray-200 prose-a:text-indigo-300 prose-strong:text-white leading-relaxed">
                <p className="text-gray-200 mb-6">{blog.variant.description}</p>
                {blog.content && (
                  <blockquote className="border-l-4 border-indigo-400 pl-4 italic text-indigo-300">
                    "{blog.content}"
                  </blockquote>
                )}
              </div>
            ) : (
              <div 
                className="prose prose-invert prose-lg max-w-none prose-headings:text-indigo-200 prose-p:text-gray-200 prose-a:text-indigo-300 prose-strong:text-white leading-relaxed"
                dangerouslySetInnerHTML={{ __html: blog.content }} 
              />
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex justify-between items-center">
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                <Tag size={16} />
                <span>Category: {blog.category?.name}</span>
              </div>
              {blog.variant?.name && (
                <div className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-600 px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                  <Tag size={16} />
                  <span>Status: {blog.variant.name}</span>
                </div>
              )}
            </div>
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all backdrop-blur-sm">
              <Share2 size={18} />
              <span>Share</span>
            </button>
          </div>
        </div>
      </section>

      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
    </div>
  );
};

export default BlogDetail;