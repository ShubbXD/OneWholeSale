// File: src/components/HeroSection.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Activity, BarChart2, Users } from "lucide-react"; // Lucide icons

export default function About() {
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
        {/* --- Heading and Description Section (Aligned Left) --- */}
        {/* Increased to max-w-7xl for a wider layout */}
        <div className="max-w-7xl mx-auto md:ml-4 lg:ml-8 xl:ml-12 text-center md:text-left">
            {/* About Us Heading (Increased Size: 5xl/6xl -> 6xl/7xl) */}
            <motion.div
              // Increased size classes to text-6xl and md:text-7xl
              className="inline-block mb-2 text-6xl md:text-7xl font-bold text-black" 
            >
              About Us
            </motion.div>

            {/* About Us Description (Aligned Left, Text Boldened) */}
            <p className="text-sm text-black mt-2 max-w-lg md:mx-0 font-semibold"> {/* Added font-semibold */}
              Empowering farmers and FPOs through data-driven, sustainable agriculture solutions.
            </p>
        </div>
        
        {/* --- Main Content: Image and Text --- */}
        {/* Using max-w-7xl and justify-center */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch justify-center gap-10 mt-12">
          
          {/* Image Section - Added right margin to push the text left */}
          <motion.img
            src="/11.jpg"
            alt="Smart agriculture innovation"
            // Retained mr- classes to create space and push the text section left
            className="w-full md:max-w-lg h-[500px] object-cover rounded-xl shadow-xl cursor-pointer md:mr-16 lg:mr-24" 
            whileHover={{
              scale: 1.03, 
              boxShadow: "0px 10px 25px rgba(0,0,0,0.25)",
            }}
          />

          {/* Text Section - Moved left due to the image's right margin */}
          <motion.div
            className="max-w-md flex flex-col gap-6 h-full justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-2xl font-semibold text-slate-900">
              Smart Agri. Real Impact.
            </h2>
            <p className="text-sm text-slate-700">
              We are a smart agri-tech startup focused on connecting farmers, FPOs,
              and stakeholders through IoT-based tools, precision farming, and
              AI-driven analytics. Our goal is to boost yield, ensure transparency,
              and empower rural economies sustainably.
            </p>

            {/* Points with Lucide Icons */}
            <div className="flex flex-col gap-6">
              <motion.div
                className="flex items-center gap-4 p-4 rounded-lg bg-white shadow-md cursor-pointer hover:shadow-xl hover:bg-green-50 transition"
                whileHover={{ scale: 1.03 }}
              >
                <Activity className="text-green-500 w-8 h-8" />
                <div>
                  <h3 className="text-base font-medium text-slate-800">IoT-Powered Insights</h3> 
                  <p className="text-sm text-slate-600">
                    Real-time monitoring of soil, weather, and crop health for better decision-making.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center gap-4 p-4 rounded-lg bg-white shadow-md cursor-pointer hover:shadow-xl hover:bg-green-50 transition"
                whileHover={{ scale: 1.03 }}
              >
                <BarChart2 className="text-green-500 w-8 h-8" />
                <div>
                  <h3 className="text-base font-medium text-slate-800">Data-Driven Growth</h3>
                  <p className="text-sm text-slate-600">
                    Empowering FPOs with actionable analytics and AI-based farm intelligence.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center gap-4 p-4 rounded-lg bg-white shadow-md cursor-pointer hover:shadow-xl hover:bg-green-50 transition"
                whileHover={{ scale: 1.03 }}
              >
                <Users className="text-green-500 w-8 h-8" />
                <div>
                  <h3 className="text-base font-medium text-slate-800">Sustainable Agri Networks</h3>
                  <p className="text-sm text-slate-600">
                    Building connected ecosystems for farmers, cooperatives, and agri partners.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}