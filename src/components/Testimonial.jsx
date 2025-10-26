// File: src/components/Testimonials.jsx
"use client";
import React, { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export default function Testimonials() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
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

  const testimonials = [
    {
      image:
        "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=200&auto=format&fit=crop&q=60",
      name: "Ramesh Naik",
      handle: "Small Farmer, Odisha",
      quote:
        "Using AgriVault’s IoT sensors, I now monitor soil and weather data in real-time. My yield improved by 20%.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=200&auto=format&fit=crop&q=60",
      name: "Neha Kumari",
      handle: "FPO Lead, Jharkhand",
      quote:
        "The platform helps us make data-driven decisions for all our member farmers — it’s a real game changer.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=60",
      name: "Arjun Patel",
      handle: "Agri Startup Founder",
      quote:
        "AgriVault’s connected ecosystem gives us seamless access to sensor data and analytics — it’s next-gen farming.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1590080875839-9e7c8a6e2f8b?w=200&auto=format&fit=crop&q=60",
      name: "Sunita Das",
      handle: "Cooperative Manager",
      quote:
        "With AgriVault’s FPO tools, we simplified logistics and improved transparency between farmers and buyers.",
    },
  ];

  const TestimonialCard = ({ card }) => (
    <div className="p-4 rounded-xl mx-4 bg-white/80 backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-300 w-72 shrink-0 border border-green-100">
      <div className="flex gap-3 items-center">
        <img
          className="size-11 rounded-full object-cover border border-green-200"
          src={card.image}
          alt={card.name}
        />
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <p className="font-semibold text-slate-800">{card.name}</p>
            <svg
              className="mt-0.5 fill-green-500"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M4.555.72a4 4 0 0 1-.297.24c-.179.12-.38.202-.59.244a4 4 0 0 1-.38.041c-.48.039-.721.058-.922.129a1.63 1.63 0 0 0-.992.992c-.071.2-.09.441-.129.922a4 4 0 0 1-.041.38 1.6 1.6 0 0 1-.245.59 3 3 0 0 1-.239.297c-.313.368-.47.551-.56.743-.213.444-.213.96 0 1.404.09.192.247.375.56.743.125.146.187.219.24.297.12.179.202.38.244.59.018.093.026.189.041.38.039.48.058.721.129.922.163.464.528.829.992.992.2.071.441.09.922.129.191.015.287.023.38.041.21.042.411.125.59.245.078.052.151.114.297.239.368.313.551.47.743.56.444.213.96.213 1.404 0 .192-.09.375-.247.743-.56.146-.125.219-.187.297-.24.179-.12.38-.202.59-.244a4 4 0 0 1 .38-.041c.48-.039.721-.058.922-.129.464-.163.829-.528.992-.992.071-.2.09-.441.129-.922a4 4 0 0 1 .041-.38c.042-.21.125-.411.245-.59.052-.078.114-.151.239-.297.313-.368.47-.551.56-.743.213-.444.213-.96 0-1.404-.09-.192-.247-.375-.56-.743a4 4 0 0 1-.24-.297 1.6 1.6 0 0 1-.244-.59 3 3 0 0 1-.041-.38c-.039-.48-.058-.721-.129-.922a1.63 1.63 0 0 0-.992-.992c-.2-.071-.441-.09-.922-.129a4 4 0 0 1-.38-.041 1.6 1.6 0 0 1-.59-.245A3 3 0 0 1 7.445.72C7.077.407 6.894.25 6.702.16a1.63 1.63 0 0 0-1.404 0c-.192.09-.375.247-.743.56m4.07 3.998a.488.488 0 0 0-.691-.69l-2.91 2.91-.958-.957a.488.488 0 0 0-.69.69l1.302 1.302c.19.191.5.191.69 0z"
              />
            </svg>
          </div>
          <span className="text-xs text-slate-500">{card.handle}</span>
        </div>
      </div>
      <p className="text-sm py-4 text-slate-700 italic leading-relaxed">
        “{card.quote}”
      </p>
    </div>
  );

  return (
    <>
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .marquee-inner {
          animation: marqueeScroll 25s linear infinite;
        }
        .marquee-reverse {
          animation-direction: reverse;
        }
      `}</style>

      <section className="relative py-20 px-4 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] bg-no-repeat bg-cover bg-center text-black overflow-hidden">
        <div className="max-w-6xl mx-auto text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-[#000000] mb-3">
            What Our Partners Say
          </h2>
          <p className="text-slate-700 text-sm md:text-base font-medium">
            Voices from farmers, FPOs, and agri innovators empowered by
            <span className="font-semibold" style={{ color: '#BF267A' }}> OneWholeSale.</span>
          </p>
        </div>

        {/* --- Marquee Row 1 --- */}
        <div className="marquee-row w-full mx-auto max-w-6xl overflow-hidden relative">
          <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent"></div>
          <div className="marquee-inner flex transform-gpu min-w-[200%] pt-10 pb-5">
            {[...testimonials, ...testimonials].map((card, index) => (
              <TestimonialCard key={index} card={card} />
            ))}
          </div>
          <div className="absolute right-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>
        </div>

        {/* --- Marquee Row 2 (Reverse) --- */}
        <div className="marquee-row w-full mx-auto max-w-6xl overflow-hidden relative">
          <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent"></div>
          <div className="marquee-inner marquee-reverse flex transform-gpu min-w-[200%] pt-10 pb-5">
            {[...testimonials, ...testimonials].map((card, index) => (
              <TestimonialCard key={index} card={card} />
            ))}
          </div>
          <div className="absolute right-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>
        </div>
      </section>
    </>
  );
}
