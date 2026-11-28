import React from "react";

const skills = [
  { name: "HTML5", icon: "fa-brands fa-html5", type: "Frontend" },
  { name: "CSS3", icon: "fa-brands fa-css3-alt", type: "Frontend" },
  { name: "JavaScript", icon: "fa-brands fa-js", type: "Language" },
  { name: "React.js", icon: "fa-brands fa-react", type: "Frontend" },
  { name: "Tailwind CSS", icon: "fa-solid fa-wind", type: "Frontend" },
  { name: "C++", icon: "fa-solid fa-code", type: "Programming" },
  { name: "DSA", icon: "fa-solid fa-diagram-project", type: "Problem Solving" },
  { name: "Node.js", icon: "fa-brands fa-node-js", type: "Backend" },
  { name: "Express.js", icon: "fa-solid fa-server", type: "Backend" },
  { name: "MongoDB", icon: "fa-solid fa-database", type: "Database" },
  { name: "Git", icon: "fa-brands fa-git-alt", type: "Tools" },
  { name: "GitHub", icon: "fa-brands fa-github", type: "Tools" },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative bg-black text-white py-28 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-cyan-500/10 blur-[130px] rounded-full"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-blue-500/10 blur-[130px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="px-6 mb-16 text-center">
          <p className="text-cyan-400 uppercase tracking-[5px] text-sm font-semibold">
            My Technical Arsenal
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4">
            Skills & <span className="text-cyan-400">Technologies.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-relaxed">
            The technologies, programming languages and tools I use to build
            modern, responsive and scalable web applications.
          </p>
        </div>

        {/* Skills Slider */}
        <div className="relative overflow-hidden">
          {/* Left Fade */}
          <div
            className="absolute left-0 top-0 h-full w-16 sm:w-28
          bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"
          ></div>

          {/* Right Fade */}
          <div
            className="absolute right-0 top-0 h-full w-16 sm:w-28
          bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"
          ></div>

          <div className="flex w-max gap-6 animate-slide relative">
            {[...skills, ...skills].map((skill, index) => (
              <div
                key={index}
                className="group relative w-44 h-48 sm:w-52 sm:h-52
                flex flex-col items-center justify-center
                rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02]
                border border-white/10
                hover:border-cyan-400/60
                hover:-translate-y-2
                transition-all duration-500"
              >
                {/* Card Glow */}
                <div
                  className="absolute inset-0 rounded-3xl
                bg-cyan-400/0 group-hover:bg-cyan-400/[0.06]
                transition duration-500"
                ></div>

                {/* Icon */}
                <div
                  className="relative w-20 h-20 rounded-2xl
                flex items-center justify-center
                bg-white/5 border border-white/10
                group-hover:border-cyan-400/40
                group-hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]
                transition duration-500"
                >
                  <i
                    className={`${skill.icon}
  text-4xl
  group-hover:scale-125
  transition duration-500`}
                    style={{
                      color: {
                        HTML5: "#E34F26",
                        CSS3: "#1572B6",
                        JavaScript: "#F7DF1E",
                        "React.js": "#61DAFB",
                        "Tailwind CSS": "#06B6D4",
                        "C++": "#00599C",
                        DSA: "#A78BFA",
                        "Node.js": "#5FA04E",
                        "Express.js": "#FFFFFF",
                        MongoDB: "#47A248",
                        Git: "#F05032",
                        GitHub: "#FFFFFF",
                      }[skill.name],
                    }}
                  ></i>
                </div>

                {/* Skill Name */}
                <h3
                  className="relative text-lg font-bold mt-5
                text-gray-200 group-hover:text-cyan-400 transition"
                >
                  {skill.name}
                </h3>

                {/* Skill Type */}
                <p className="relative text-xs text-gray-500 mt-2">
                  {skill.type}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-16 text-center px-6">
          <p className="text-gray-500 text-sm tracking-wide">
            <span className="text-cyan-400">✦</span> Always learning. Always
            building. Always improving.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
