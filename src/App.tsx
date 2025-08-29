import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="scroll-smooth bg-white dark:bg-gray-900 dark:text-white">
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
      <div className="max-w-6xl mx-auto py-6 px-4 flex justify-center items-center text-md text-gray-600 dark:text-gray-400 text-center">
        <p className="text-center">
          © {new Date().getFullYear()} Pranjal Kumar Singh. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default App;
