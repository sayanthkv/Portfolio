import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PlaceholderModal from "./components/PlaceholderModal";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [modalConfig, setModalConfig] = useState(null);

  // ScrollSpy to detect active section
  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "projects", "education", "journey", "contact"];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openPlaceholderModal = (data) => {
    setModalConfig(data);
  };

  const closePlaceholderModal = () => {
    setModalConfig(null);
  };

  return (
    <div className="portfolio-app">
      {/* Sticky Top Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Main Page Flow */}
      <main id="main-content">
        <Hero onOpenPlaceholderModal={openPlaceholderModal} />
        <About />
        <Skills />
        <Projects onOpenPlaceholderModal={openPlaceholderModal} />
        <Education />
        <Journey />
        <Contact onOpenPlaceholderModal={openPlaceholderModal} />
      </main>

      {/* Footer */}
      <Footer onOpenPlaceholderModal={openPlaceholderModal} />

      {/* Placeholder Guidance Modal */}
      <PlaceholderModal
        isOpen={Boolean(modalConfig)}
        onClose={closePlaceholderModal}
        data={modalConfig}
      />
    </div>
  );
}

export default App;
