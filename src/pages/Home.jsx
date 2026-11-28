import React from "react";

const Home = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden w-full min-h-screen bg-black text-white"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full"></div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto min-h-screen flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-20 px-5 sm:px-8 py-12 md:py-0">
        {/* Left Side - Text */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start justify-center gap-6 text-center md:text-left">
          <p className="text-cyan-400 text-base sm:text-lg font-semibold tracking-wide">
            BCA Student | Developer
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Hello, I'm
            <span className="text-cyan-400 block drop-shadow-[0_0_20px_rgba(34,211,238,0.25)]">
              Shivansh Mishra
            </span>
          </h1>

          <h2 className="font-semibold text-xl sm:text-2xl text-gray-200">
            Full Stack Developer
          </h2>

          <p className="text-gray-400 text-base sm:text-xl leading-relaxed max-w-xl">
            I build modern and responsive web applications with a passion for
            clean code and great user experience.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            {/* View Projects Button */}
            <button
              onClick={scrollToProjects}
              className="bg-cyan-400 text-black px-6 py-3 rounded-full font-semibold
              hover:bg-cyan-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/20
              transition duration-300"
            >
              View Projects
              <i className="fa-solid fa-arrow-down ml-2"></i>
            </button>

            {/* Download Resume Button */}
            <a
              href="/src/assets/Shivansh_Mishra_Resume.pdf"
              download="Shivansh-Mishra-Resume.pdf"
              className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-full
              font-semibold hover:bg-cyan-400 hover:text-black hover:scale-105
              transition duration-300 text-center"
            >
              <i className="fa-solid fa-download mr-2"></i>
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-5 mt-2">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/shivansh-mishra-0b1a4b1b6/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-12 h-12 flex items-center justify-center rounded-full
              border border-white/10 text-gray-400 hover:text-cyan-400
              hover:border-cyan-400 hover:-translate-y-1 transition duration-300"
            >
              <i className="fa-brands fa-linkedin text-xl"></i>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-12 h-12 flex items-center justify-center rounded-full
              border border-white/10 text-gray-400 hover:text-cyan-400
              hover:border-cyan-400 hover:-translate-y-1 transition duration-300"
            >
              <i className="fa-brands fa-github text-xl"></i>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-12 h-12 flex items-center justify-center rounded-full
              border border-white/10 text-gray-400 hover:text-cyan-400
              hover:border-cyan-400 hover:-translate-y-1 transition duration-300"
            >
              <i className="fa-brands fa-instagram text-xl"></i>
            </a>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <div className="relative group">
            {/* Image Glow */}
            <div
              className="absolute inset-0 rounded-full bg-cyan-400 blur-2xl
              opacity-20 group-hover:opacity-40 transition duration-500"
            ></div>

            {/* Profile Image */}
            <img
              src="/src/assets/profile.jpg"
              alt="Shivansh Mishra"
              className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80
              object-cover rounded-full border-4 border-cyan-400
              shadow-lg shadow-cyan-500/30 transition duration-500
              group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
