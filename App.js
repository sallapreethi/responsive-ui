import React from "react";
import Navbar from "./Navbar";
import CheckboxTree from "./CheckboxTree";

function App() {
  return (
    <div>
      
      <Navbar />

      <section id="home" className="h-screen flex items-center justify-center bg-gray-100">
        <h2 className="text-3xl font-bold">Welcome to My App</h2>
      </section>

      <section id="about" className="h-screen flex flex-col items-center justify-center bg-gray-200">
        <h2 className="text-2xl font-semibold mb-4">About Section</h2>
        <CheckboxTree />
      </section>

      <section id="contact" className="h-screen flex items-center justify-center bg-gray-300">
        <h2 className="text-2xl font-semibold">Contact Us</h2>
      </section>
    </div>
  );
}

export default App;