// File: src/components/Services.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { LeafyGreen, GitBranch, Zap, CloudDrizzle } from "lucide-react"; // Lucide icons

export default function Services() {
  const services = [
    {
      title: "IoT-Based Farm Monitoring",
      description:
        "Real-time tracking of soil, weather, and crop conditions using smart sensors.",
      icon: CloudDrizzle,
    },
    {
      title: "FPO & Farmer Empowerment",
      description:
        "Connecting farmers and FPOs with data-driven tools for better decision-making.",
      icon: LeafyGreen,
    },
    {
      title: "Precision Agriculture Analytics",
      description:
        "AI-driven insights to optimize crop yield, reduce costs, and ensure sustainable growth.",
      icon: Zap,
    },
    {
      title: "Sustainable Agri Networks",
      description:
        "Building connected ecosystems for cooperatives, stakeholders, and agri partners.",
      icon: GitBranch,
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <section
        className="relative py-16 px-4 overflow-hidden bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] bg-no-repeat bg-cover bg-center text-black"
      >
        <div 
          className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10"
        >
          
          {/* Services Section (LEFT) - The text box */}
          <motion.div
            // UPDATED: Added left margin (md:ml-12 lg:ml-16) to shift the content right.
            // Adjusted right margin slightly for better spacing against the images.
            className="flex-1 flex flex-col gap-6 md:max-w-lg md:text-left md:mr-20 lg:mr-28 md:ml-12 lg:ml-16" 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Our Services and What We Offer headings */}
            <p className="text-4xl md:text-5xl font-bold text-black">Our Services</p> 
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
              What We Offer
            </h1>
            
            <p className="text-sm text-slate-700 mb-6">
              Empowering farmers and FPOs through innovative, technology-driven agriculture solutions.
            </p>

            <div className="flex flex-col gap-4">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-5 rounded-xl bg-white bg-opacity-80 shadow-lg border border-green-100 transition cursor-pointer"
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                    backgroundColor: "#F0FFF4",
                  }}
                >
                  <service.icon className="text-black w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-black">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Section (RIGHT) */}
          <div 
            // Margin remains large to keep images lowered
            className="flex flex-col gap-6 md:w-1/2 lg:w-[45%] xl:w-[40%] items-center md:items-start mt-32 md:mt-44" 
          >
            <motion.img
              className="max-w-xs sm:max-w-sm w-full h-[250px] object-cover rounded-xl shadow-2xl cursor-pointer" 
              src="/12.jpg" 
              alt="Smart agriculture innovation 1"
              whileHover={{
                scale: 1.05, 
                boxShadow: "0px 18px 36px rgba(0,0,0,0.35)", 
              }}
            />
            <motion.img
              className="max-w-xs sm:max-w-sm w-full h-[250px] object-cover rounded-xl shadow-2xl cursor-pointer mt-6 md:mt-10" 
              src="/8.jpg" 
              alt="Smart agriculture innovation 2"
              whileHover={{
                scale: 1.05, 
                boxShadow: "0px 18px 36px rgba(0,0,0,0.35)",
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}