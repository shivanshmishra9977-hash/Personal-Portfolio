import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        "service_3nrbbfi",
        "template_xl53urf",
        e.target,
        "o47RL3pY7UvMEZEEc",
      );

      setStatus("Message sent successfully! I'll contact you soon.");
      e.target.reset();
    } catch (error) {
      console.error("Email error:", error);
      setStatus("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-black text-white py-24 px-5 sm:px-8 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-10 left-0 w-80 h-80 bg-cyan-500/10 blur-[130px] rounded-full"></div>
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-blue-500/10 blur-[130px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-[5px] text-sm font-semibold">
            Get In Touch
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4">
            Let's <span className="text-cyan-400">Connect.</span>
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto mt-5 leading-relaxed">
            Have a project idea, collaboration opportunity or just want to say
            hello? Feel free to send me a message.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Side */}
          <div className="lg:col-span-2 flex flex-col justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold">
                Let's talk about your{" "}
                <span className="text-cyan-400">ideas.</span>
              </h3>

              <p className="text-gray-400 mt-4 leading-relaxed">
                I'm always open to discussing new projects, creative ideas and
                opportunities.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center">
                  <i className="fa-solid fa-envelope text-cyan-400 text-xl"></i>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="text-white font-medium break-all">
                    shivix.carear@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center">
                  <i className="fa-solid fa-location-dot text-cyan-400 text-xl"></i>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Location</p>
                  <p className="text-white font-medium">India</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-4">Connect with me</p>

              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/shivansh-mishra-0b1a4b1b6/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-cyan-400 hover:text-black transition"
                >
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>

                <a
                  href="https://github.com/YOUR_USERNAME"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl hover:bg-cyan-400 hover:text-black transition"
                >
                  <i className="fa-brands fa-github"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="lg:col-span-3 bg-[#080d12] border border-white/10 rounded-3xl p-6 sm:p-9 hover:border-cyan-400/30 transition">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="from_name"
                    placeholder="Enter your name"
                    required
                    maxLength={80}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:border-cyan-400 transition"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Your Email
                  </label>

                  <input
                    type="email"
                    name="from_email"
                    placeholder="Enter your email"
                    required
                    maxLength={120}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:border-cyan-400 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  maxLength={20}
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:border-cyan-400 transition"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  maxLength={3000}
                  className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white outline-none focus:border-cyan-400 transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-cyan-400 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
                {!loading && <i className="fa-solid fa-paper-plane"></i>}
              </button>

              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-center text-sm ${
                    status.startsWith("Message sent")
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
