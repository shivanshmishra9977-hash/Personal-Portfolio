import React from "react";

const projects = [
  {
    number: "01",
    title: "ShivixEdu",
    subtitle: "EdTech Platform",
    description:
      "A student-focused educational platform for study notes and previous year question papers, featuring authentication, paid PDF access and an admin dashboard.",
    image: "/src/assets/shivixedu.png",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/YOUR_USERNAME/shivixedu",
    live: "https://shivixedu.pages.dev/",
    featured: true,
  },
  {
    number: "02",
    title: "Personal Portfolio",
    subtitle: "Frontend Development",
    description:
      "A modern and responsive portfolio to showcase my skills, projects and journey as a developer.",
    image: "/src/assets/portfolio.png",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/YOUR_USERNAME/portfolio",
    live: "#",
    featured: false,
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative bg-black text-white py-16 sm:py-20 px-5 sm:px-8 overflow-hidden scroll-mt-24"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-10 right-0 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <p className="text-cyan-400 uppercase tracking-[4px] text-xs font-semibold">
            My Work
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Featured <span className="text-cyan-400">Projects.</span>
          </h2>

          <p className="text-gray-400 max-w-xl mt-4 text-sm sm:text-base leading-relaxed">
            Projects built with creativity, problem-solving and modern web
            technologies.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.number}
              className={`group relative rounded-2xl overflow-hidden
              bg-[#080d12] border border-white/10
              hover:border-cyan-400/50 hover:-translate-y-1
              transition-all duration-300
              ${project.featured ? "md:col-span-2" : ""}`}
            >
              <div
                className={`grid ${
                  project.featured ? "md:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {/* Image */}
                <div
                  className={`relative overflow-hidden bg-[#101820]
                  ${project.featured ? "h-56 sm:h-64 md:h-72" : "h-52"}`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="absolute inset-0 w-full h-full object-cover
                    group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                  <span
                    className="absolute top-4 left-4 text-cyan-400
                    bg-black/70 backdrop-blur-md border border-white/10
                    px-3 py-1.5 rounded-full text-xs font-semibold"
                  >
                    {project.subtitle}
                  </span>
                </div>

                {/* Details */}
                <div className="p-5 sm:p-6 flex flex-col justify-center">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-cyan-400 text-xs tracking-[2px] font-semibold">
                      PROJECT / {project.number}
                    </span>

                    <i className="fa-solid fa-arrow-up-right-from-square text-gray-500 group-hover:text-cyan-400 transition"></i>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold group-hover:text-cyan-400 transition duration-300">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mt-3 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.tech.map((technology) => (
                      <span
                        key={technology}
                        className="text-xs text-gray-300
                        bg-white/5 border border-white/10
                        px-2.5 py-1.5 rounded-lg
                        hover:border-cyan-400/50 hover:text-cyan-400 transition"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-wrap gap-5 mt-6">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-white
                      hover:text-cyan-400 transition font-semibold"
                    >
                      <i className="fa-brands fa-github text-lg"></i>
                      Source Code
                    </a>

                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-cyan-400
                        hover:text-white transition font-semibold"
                      >
                        Live Preview
                        <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="mt-10 text-center">
          <p className="text-gray-500 text-xs sm:text-sm tracking-wide">
            <span className="text-cyan-400">✦</span> More ideas. More projects.
            More learning.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
