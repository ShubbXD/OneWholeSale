// File: src/components/Testimonials.jsx
"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Lenis from "@studio-freight/lenis";

export default function Testimonials() {
  useEffect(() => {
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.08,
      wheelMultiplier: 1.1,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  const stats = [
    { value: "10,800+ ", label: "Farm Land in Acres" },
    { value: "42,000+", label: "Farmers Impacted" },
    { value: "3+", label: "States" },
    { value: "85+", label: "Active FPO Partners" },
  ];

  const sdgGoals = [
    { number: 1, title: "No Poverty", logo: "/SDG-1.jpg" },
    { number: 2, title: "Zero Hunger", logo: "/SDG-2.jpg" },
    { number: 3, title: "Good Health & Well-Being", logo: "/SDG-3.png" },
    { number: 5, title: "Gender Equality", logo: "/SDG-5.png" },
    { number: 8, title: "Decent Work & Economic Growth", logo: "/SDG-8.jpg" },
    { number: 13, title: "Climate Action", logo: "/SDG-13.jpg" },
  ];

  return (
    <section
      className="relative py-24 px-4 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] bg-no-repeat bg-cover bg-center text-black overflow-hidden"
    >
      {/* FPO Stats */}
      <div className="max-w-7xl mx-auto text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">
          FPO & Farmer Impact
        </h2>
        <p className="text-slate-800 max-w-2xl mx-auto mb-14">
          Driving tangible results for farmers and cooperative partners through IoT and smart agriculture.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-white/30 backdrop-blur-md border border-white/20 shadow-lg hover:shadow-2xl transition-all"
            >
              <p className="text-4xl font-bold text-black">{stat.value}</p>
              <p className="text-sm text-black/80 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SDG Goals Section */}
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-black">
Our Allignment towards UN SDG's        </h2>
        <p className="text-black/80 mt-3 max-w-2xl mx-auto">
As a community based Agri-Tech startup, OneWholesale focuses on achieving specific UN sustainable development goals to foster social and environmental impacts      </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-8 mt-12">
          {sdgGoals.map((goal, index) => (
            <motion.div
              key={goal.number}
              className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <img
                src={goal.logo}
                alt={`SDG ${goal.number} - ${goal.title}`}
                className="w-16 h-16 md:w-20 md:h-20 mb-4 object-contain"
              />
              <h3 className="text-sm md:text-base font-semibold text-slate-800">
                {goal.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
