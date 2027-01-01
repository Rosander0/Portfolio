import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import OpenSource from "./components/OpenSource";
import About from "./components/About";
import Footer from "./components/Footer";

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Replicate the original board-power-up motion on mount
    const timer = requestAnimationFrame(() => {
      setIsReady(true);
    });
    return () => cancelAnimationFrame(timer);
  }, []);

  return (
    <div className={`app-container ${isReady ? "ready" : "mounting"}`}>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <OpenSource />
        <About />
      </main>
      <Footer />
    </div>
  );
}
