"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Lenis from "@studio-freight/lenis";

export default function Certificate() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const threshold = 12;

  // ✅ Initialize smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  // ✅ Handle card tilt
  const handleMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setTilt({ x: y * -threshold, y: x * threshold });
  };

  // ✅ Certificates data
  const certificates = [
    {
      img: "A1.png",
      title: "Finalist (Global Fintech & ecommerce platform) at Gitex 2023, Dubai",
      desc: "Recognized among top global innovators at GITEX Dubai for creating a scalable fintech & ecommerce solution with strong international potential.",
    },
    {
      img: "A2.png",
      title: "Top 200 Startups by IDFC leap to Unicorn 2022-23",
      desc: "Selected among India’s most promising early-stage startups for innovation, growth potential, and impactful problem-solving.",
    },
    {
      img: "A3.png",
      title: "Top 20 Startup(Fund Stack 2023) by Startup Odisha",
      desc: "Acknowledged by Startup Odisha for demonstrating strong product vision, market readiness, and a sustainable business model.",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <section
        className="relative py-20 px-6 md:px-12 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] bg-cover bg-center bg-no-repeat overflow-hidden text-black"
      >
        {/* Section Title */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h1 className="text-5xl font-bold mb-3">Recognitions & Awards</h1>
          <p className="text-slate-700 text-sm">
            Celebrating our milestones, partnerships, and certifications that affirm our commitment to innovation in agri-tech.
          </p>
        </motion.div>

        {/* ✅ Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
          {certificates.map((item, index) => (
            <motion.div
              key={index}
              className="group rounded-2xl shadow-2xl overflow-hidden bg-white/80 backdrop-blur-sm border border-green-100 cursor-pointer transition-transform duration-500 ease-out max-w-sm md:max-w-md hover:shadow-green-200 hover:shadow-2xl hover:scale-105"
              onMouseMove={handleMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* ✅ Updated image section (Fix for A2 & A3 zoom) */}
              <div className="overflow-hidden bg-white flex items-center justify-center h-64">
                <img
                  src={item.img}
                  alt={item.title}
                  className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-black mb-2 group-hover:text-green-700 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Background Glow Animation */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-green-200/40 rounded-full blur-3xl -z-10"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        ></motion.div>
      </section>
    </>
  );
}
