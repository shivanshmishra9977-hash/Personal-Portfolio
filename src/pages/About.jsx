import React from "react";

const About = () => {
  return (
    <section id="about" className="bg-black text-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-cyan-400 uppercase tracking-[4px] text-sm font-semibold">
            Get to know me
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold mt-3">
            About <span className="text-cyan-400">Me.</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* About Card */}
          <div className="md:col-span-2 group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-gray-900 to-black p-8 sm:p-10 hover:border-cyan-500/50 transition duration-300">
            <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 blur-3xl rounded-full"></div>

            <div className="relative z-10">
              <span className="text-cyan-400 text-sm font-semibold">
                01 / WHO I AM
              </span>

              <h3 className="text-3xl sm:text-4xl font-bold mt-6 leading-tight">
                Building my skills,
                <span className="text-cyan-400"> one project</span> at a time.
              </h3>

              <p className="text-gray-400 text-lg leading-relaxed mt-6 max-w-2xl">
                I'm a BCA student and aspiring Full Stack Developer. I enjoy
                creating modern web applications, exploring new technologies and
                turning ideas into functional digital experiences.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full border border-cyan-500/30 text-cyan-400 text-sm">
                  Web Development
                </span>

                <span className="px-4 py-2 rounded-full border border-cyan-500/30 text-cyan-400 text-sm">
                  Problem Solving
                </span>

                <span className="px-4 py-2 rounded-full border border-cyan-500/30 text-cyan-400 text-sm">
                  Learning
                </span>
              </div>
            </div>
          </div>

          {/* Education Card */}
          <div className="group rounded-3xl border border-white/10 bg-gray-900/50 p-8 hover:border-cyan-500/50 transition duration-300">
            <span className="text-cyan-400 text-sm font-semibold">
              02 / EDUCATION
            </span>

            <div className="mt-8">
              <i className="fa-solid fa-graduation-cap text-4xl text-cyan-400 group-hover:scale-110 transition duration-300"></i>

              <h3 className="text-2xl font-bold mt-5">
                Bachelor of Computer Applications
              </h3>

              <p className="text-gray-400 mt-3">
                Currently pursuing BCA and developing my technical foundation.
              </p>
            </div>
          </div>

          {/* Developer Card */}
          <div className="group rounded-3xl border border-white/10 bg-gray-900/50 p-8 hover:border-cyan-500/50 transition duration-300">
            <span className="text-cyan-400 text-sm font-semibold">
              03 / WHAT I DO
            </span>

            <i className="fa-solid fa-code text-4xl text-cyan-400 mt-8 group-hover:scale-110 transition duration-300"></i>

            <h3 className="text-2xl font-bold mt-5">Full Stack Development</h3>

            <p className="text-gray-400 mt-3 leading-relaxed">
              Developing responsive interfaces, working with APIs and building
              backend functionality.
            </p>
          </div>

          {/* Mindset Card */}
          <div className="md:col-span-2 group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-gray-900 via-gray-900 to-cyan-950/30 p-8 sm:p-10 hover:border-cyan-500/50 transition duration-300">
            <span className="text-cyan-400 text-sm font-semibold">
              04 / MY MINDSET
            </span>

            <i className="fa-solid fa-lightbulb text-4xl text-cyan-400 mt-6"></i>

            <h3 className="text-3xl sm:text-4xl font-bold mt-5">
              Learn. Build. <span className="text-cyan-400">Improve.</span>
            </h3>

            <p className="text-gray-400 text-lg mt-4 max-w-2xl">
              I believe in learning by doing, writing better code, tackling
              challenges and consistently improving my development skills.
            </p>

            <div className="mt-6 text-cyan-400 font-medium">
              "Every project is an opportunity to grow."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
