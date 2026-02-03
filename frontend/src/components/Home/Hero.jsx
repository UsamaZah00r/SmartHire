import React from "react";

const Hero = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-md rounded-lg p-6 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Job Portal
        </h1>
        <p className="text-gray-700 mb-6">
          Your gateway to exciting career opportunities. Explore jobs, connect
          with recruiters, and take the next step in your professional journey.
        </p>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-500 transition">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Hero;
