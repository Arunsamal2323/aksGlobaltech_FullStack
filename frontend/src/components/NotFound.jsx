/** @format */

import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 text-white px-4">
      <h1 className="text-9xl font-extrabold mb-4">404</h1>

      <h2 className="text-3xl sm:text-4xl font-bold mb-2 text-cyan-400">
        Page Not Found
      </h2>

      <p className="text-lg sm:text-xl mb-8 text-slate-300 text-center max-w-xl">
        Oops! The page you are looking for doesn’t exist or has been moved.
      </p>

      <Link
        to="/"
        className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105">
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
