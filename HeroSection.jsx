import React from "react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="flex flex-col lg:flex-row items-center justify-between p-8 bg-gray-100"
    >
     
      <div className="max-w-lg">
        <h2 className="text-3xl font-bold mb-4">Welcome to MyApp</h2>
        <p className="text-gray-700 mb-6">
          This is a responsive React project. Resize your browser to see how it
          adapts to different screen sizes.
        </p>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
          Get Started
        </button>
      </div>

      
      <div className="mt-6 lg:mt-0">
        <img
          src="https://via.placeholder.com/400x250"
          alt="Hero"
          className="rounded-lg shadow"
        />
      </div>
    </section>
  );
}