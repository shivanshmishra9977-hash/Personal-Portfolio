import React, { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    ["Home", "home"],
    ["About", "about"],
    ["Skills", "skills"],
    ["Projects", "projects"],
    ["Contact", "contact"],
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (!section) {
      console.log("Section not found:", id);
      return;
    }

    section.style.scrollMarginTop = "100px";

    window.scrollTo({
      top: section.offsetTop - 100,
      behavior: "smooth",
    });

    setMenuOpen(false);
  };
  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-lg border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="text-2xl font-bold tracking-wide"
          >
            Shivansh<span className="text-cyan-400"> Mishra</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(([name, id]) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="text-gray-300 hover:text-cyan-400 transition duration-300 font-medium"
              >
                {name}
              </button>
            ))}
          </nav>

          {/* Desktop Hire Me */}
          <div className="hidden lg:block">
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-cyan-400 text-black font-bold px-6 py-3 rounded-full hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20 transition duration-300"
            >
              Hire Me
              <i className="fa-solid fa-arrow-up-right-from-square ml-2 text-sm"></i>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-2xl text-cyan-400"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav className="lg:hidden flex flex-col gap-5 pt-6 pb-3 border-t border-white/10 mt-4">
            {navLinks.map(([name, id]) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="text-left text-gray-300 hover:text-cyan-400 transition font-medium"
              >
                {name}
              </button>
            ))}

            <button
              onClick={() => scrollToSection("contact")}
              className="bg-cyan-400 text-black font-bold px-5 py-3 rounded-full text-center"
            >
              Hire Me
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
