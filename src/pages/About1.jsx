"use client";
import React from "react";
import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

export default function AboutUs() {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [tooltipVisible, setTooltipVisible] = React.useState(false);
  const imgRef = React.useRef(null);

  const handleMouseMove = (e) => {
    const bounds = imgRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  return (
    <>
      {/* POPPINS FONT */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');
        * { font-family: 'Poppins', sans-serif; }
      `}</style>

      <section className="w-full min-h-screen px-6 md:px-20 lg:px-28 py-24 relative overflow-hidden bg-white text-black">
        {/* BACKGROUND GRID */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] bg-cover bg-center" />

        {/* LIGHT GLOW EFFECTS */}
        <div className="absolute top-40 left-20 w-72 h-72 bg-purple-300/30 blur-[120px] rounded-full" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-300/30 blur-[120px] rounded-full" />

        {/* HEADER */}
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold text-left drop-shadow-sm"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          About Us
        </motion.h1>

        <motion.p
          className="text-base md:text-lg text-slate-600 mt-3 max-w-xl text-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          Know the vision and values that fuel our journey.
        </motion.p>

        {/* CEO SECTION */}
        <motion.div
          className="relative flex flex-col md:flex-row items-center gap-12 mt-20 max-w-6xl bg-white/30 backdrop-blur-md border border-white/20 p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* IMAGE WITH TOOLTIP */}
          <div
            className="relative w-full md:w-1/2"
            ref={imgRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setTooltipVisible(true)}
            onMouseLeave={() => setTooltipVisible(false)}
          >
            <span
              className="absolute px-3 py-1 z-20 text-sm rounded-lg bg-white/60 border border-gray-300 backdrop-blur-md text-gray-900 font-medium pointer-events-none shadow-md"
              style={{
                top: position.y + 10,
                left: position.x + 10,
                opacity: tooltipVisible ? 1 : 0,
                transform: tooltipVisible ? "scale(1)" : "scale(0.6)",
                transition: "opacity 0.25s ease, transform 0.25s ease",
              }}
            >
              CEO & Founder
            </span>

            <img
              src="/CEO.jpeg"
              alt="CEO"
              className="w-full h-[400px] object-cover rounded-2xl shadow-2xl hover:-translate-y-2 transition-all duration-300"
            />
          </div>

          {/* TEXT */}
          <div className="w-full md:w-1/2">
            <h3 className="text-4xl font-bold text-black mb-4">Meet Our CEO</h3>
            <p className="text-black/80 leading-relaxed text-base">
              A visionary leader committed to uplifting rural India through inclusive,
              technology-driven innovation. With a deep sense of empathy and purpose,
              our CEO drives the mission to create long-lasting impact using accessible
              and meaningful solutions.
            </p>
          </div>
        </motion.div>

        {/* EXPERIENCE + CONTACT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-24 mb-20">
          {/* EXPERIENCE */}
          <motion.div
            className="p-8 rounded-3xl bg-white/30 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-3 text-black">Our Experience</h3>

            <p className="text-black/80 text-sm leading-relaxed">
              With years of hands-on innovation in IoT, AI, rural tech, and sustainability,
              we’ve built practical solutions across agriculture, healthcare, education,
              and community safety — all focused on bringing meaningful change to real lives.
            </p>

            <ul className="mt-4 space-y-2 text-sm text-black/80">
              <li>• 20+ Successful Tech Deployments</li>
              <li>• Award-Winning Rural Innovation</li>
              <li>• Government & Startup Collaborations</li>
              <li>• Scalable MVP-to-Product Strategy</li>
            </ul>
          </motion.div>

          {/* CONTACT SECTION */}
          <motion.div
            className="p-8 rounded-3xl bg-white/30 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h3 className="text-2xl font-semibold mb-3 text-black">Contact Information</h3>

            <p className="text-black/80 leading-relaxed text-base mb-4">
              We’re always open to collaborations, partnerships, and impactful ideas. Reach out anytime.
            </p>

            <ul className="text-black/80 space-y-2 text-sm mb-6">
              <li><strong>Phone:</strong> 8917581393 (Home)</li>
              <li><strong>Email:</strong> abhigyan@onewholesale.in</li>
            </ul>

            {/* LINKEDIN BUTTON */}
            <a
              href="https://linkedin.com/in/abhigyanchoudhury"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2 bg-black text-white rounded-xl hover:bg-blue-700 transition shadow-md w-fit"
            >
              <Linkedin size={18} />
              Abhigyan’s LinkedIn
            </a>

            <button className="mt-6 px-5 py-2 bg-black text-white rounded-xl hover:bg-gray-800 transition">
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* VALUES */}
        <motion.h2
          className="text-3xl font-semibold mt-10 text-left text-black"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          What We Believe In
        </motion.h2>

        <p className="text-sm text-black/70 mt-1 mb-10 text-left">
          Our core principles that guide our every decision.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Innovation", text: "Building practical, scalable solutions that create real change." },
            { title: "Empathy", text: "Understanding people deeply to design meaningful outcomes." },
            { title: "Simplicity", text: "Making technology intuitive and easy for everyone to use." },
            { title: "Impact", text: "Focusing on long-term transformation for rural communities." },
          ].map((card, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl shadow-md bg-white/30 backdrop-blur-md border border-white/20 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <h3 className="font-semibold text-xl mb-2 text-black">{card.title}</h3>
              <p className="text-sm text-black/80">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
