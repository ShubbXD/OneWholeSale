// File: src/components/Gallery.jsx
"use client";
import React from "react";

export default function Gallery() {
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
        {/* Headings */}
        <h1 className="text-5xl font-semibold text-center mx-auto text-slate-900">
          Our Work in Action
        </h1>
        <p className="text-sm text-slate-700 text-center mt-3 max-w-lg mx-auto">
          See how we are implementing technology to empower rural communities and drive sustainable growth.
        </p>

        {/* Gallery Section */}
        <div className="flex items-center gap-6 h-[400px] w-full max-w-6xl mt-10 mx-auto">
          {/* Gallery Item 1 */}
          <div className="relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full rounded-xl overflow-hidden shadow-lg">
            <img
              className="h-full w-full object-cover object-center"
              src="/9.jpg"
              alt="IoT sensors in a farm"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <h1 className="text-3xl font-semibold">Precision Farming</h1>
              <p className="text-sm">
                Real-time data collection via IoT for optimized resource utilization.
              </p>
            </div>
          </div>

          {/* Gallery Item 2 */}
          <div className="relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full rounded-xl overflow-hidden shadow-lg">
            <img
              className="h-full w-full object-cover object-right"
              src="/10.jpg"
              alt="Group of farmers receiving training"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <h1 className="text-3xl font-semibold">FPO Empowerment</h1>
              <p className="text-sm">
                Building cooperatives and providing digital literacy to rural entrepreneurs.
              </p>
            </div>
          </div>

          {/* Gallery Item 3 */}
          <div className="relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full rounded-xl overflow-hidden shadow-lg">
            <img
              className="h-full w-full object-cover object-center"
              src="/13.jpg"
              alt="Healthy crop being inspected"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <h1 className="text-3xl font-semibold">Sustainable Yield</h1>
              <p className="text-sm">
                Using AI analytics to predict crop needs and minimize environmental impact.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
