import Home from "./Home";
import About from "./About";
import Quality from "./Quality";
import Skill from "./Skill";
import Service from "./Service";
import Portfolio from "./Portfolio";
import DownloadCV from "./DownloadCV";
import './App.css'

import { useState } from "react";
import { Menu, X } from "lucide-react";
import ScrollButtons from "./scrollButton";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
<div className="fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between px-8 py-4 shadow   bg-white">

        {/* Logo */}
        <h1 className="text-green-500 text-3xl font-bold">
          Mohit<span className="text-black">Folio</span>
        </h1>

        {/* Desktop Navbar */}
        <div className="hidden md:flex gap-4 lg:gap-6  text-[17px] 2xl:text-2xl">
          <a className="hover:text-green-600" href="#home">Home</a>
          <a className="hover:text-green-600" href="#about">About</a>
          <a className="hover:text-green-600" href="#quality">Quality</a>
          <a className="hover:text-green-600" href="#skill">Skill</a>
          <a className="hover:text-green-600" href="#service">Service</a>
          <a className="hover:text-green-600" href="#portfolio">Portfolio</a>
        </div>

        {/* Download Button */}
        <div className="hidden md:block">
          <DownloadCV />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>
     

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden  flex flex-col gap-4 text-black bg-white shadow-lg p-7">

          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#quality" onClick={() => setMenuOpen(false)}>Quality</a>
          <a href="#skill" onClick={() => setMenuOpen(false)}>Skill</a>
          <a href="#service" onClick={() => setMenuOpen(false)}>Service</a>
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>

          <DownloadCV />
        </div>
      )}
 </div>
      {/* Sections */}
      <section id="home">
        <Home />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="quality">
        <Quality />
      </section>

      <section id="skill">
        <Skill />
      </section>

      <section id="service">
        <Service />
      </section>

      <section id="portfolio">
        <Portfolio />
      </section>
      <ScrollButtons/>
    </>
  );
}

export default App;