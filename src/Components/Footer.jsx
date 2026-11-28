import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#05080c] text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/4 w-72 h-40 bg-cyan-500/10 blur-[100px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 pb-14">
          {/* Brand */}
          <div>
            <a href="#home" className="text-3xl font-bold tracking-tight">
              Shivansh
              <span className="text-cyan-400"> Mishra</span>
            </a>

            <p className="text-gray-400 mt-5 leading-relaxed max-w-sm">
              A passionate developer focused on building modern, responsive and
              meaningful digital experiences.
            </p>

            <div className="flex gap-3 mt-7">
              <a
                href="https://www.linkedin.com/in/shivansh-mishra-0b1a4b1b6/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 text-lg hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition duration-300"
              >
                <i className="fa-brands fa-linkedin-in"></i>
              </a>

              <a
                href="https://github.com/YOUR_USERNAME"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 text-lg hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition duration-300"
              >
                <i className="fa-brands fa-github"></i>
              </a>

              <a
                href="https://instagram.com/YOUR_USERNAME"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-gray-400 text-lg hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition duration-300"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Quick <span className="text-cyan-400">Links</span>
            </h3>

            <ul className="space-y-4">
              {[
                ["Home", "#home"],
                ["About", "#about"],
                ["Skills", "#skills"],
                ["Projects", "#projects"],
                ["Contact", "#contact"],
              ].map(([name, link]) => (
                <li key={name}>
                  <a
                    href={link}
                    className="text-gray-400 hover:text-cyan-400 hover:translate-x-2 inline-block transition duration-300"
                  >
                    <span className="text-cyan-400 mr-2">›</span>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Let's <span className="text-cyan-400">Connect</span>
            </h3>

            <p className="text-gray-400 leading-relaxed mb-6">
              Have an idea or opportunity? Let's create something meaningful
              together.
            </p>

            <a
              href="mailto:shivix.carear@gmail.com"
              className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition break-all"
            >
              <i className="fa-solid fa-envelope text-cyan-400 text-lg"></i>
              shivanshmishra9977@gmail.com
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 mt-7 bg-cyan-400 text-black font-bold px-6 py-3 rounded-full hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20 transition"
            >
              Let's Talk
              <i className="fa-solid fa-arrow-up-right-from-square text-sm"></i>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10"></div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pt-7">
          <p className="text-gray-500 text-sm text-center">
            © {currentYear}{" "}
            <span className="text-cyan-400 font-semibold">Shivansh Mishra</span>
            . All rights reserved.
          </p>

          <p className="text-gray-500 text-sm flex items-center gap-2">
            Designed & Built with
            <i className="fa-solid fa-heart text-cyan-400"></i>
            using React & Tailwind CSS
          </p>

          {/* Back To Top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="w-11 h-11 rounded-xl border border-cyan-400/30 text-cyan-400 flex items-center justify-center hover:bg-cyan-400 hover:text-black transition duration-300"
          >
            <i className="fa-solid fa-arrow-up"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
