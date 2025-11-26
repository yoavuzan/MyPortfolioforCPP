import React from "react";
import Header from "./components/Header.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";

function App() {
  return (
    <div className="bg-gradient-to-r from-purple-700 via-pink-500 to-red-500 text-white min-h-screen font-sans">
      <Header />
      <About />
      <Contact />
    </div>
  );
}

export default App;
