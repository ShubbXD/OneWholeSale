"use client";
import { motion } from "framer-motion";
import Lenis from "@studio-freight/lenis";
import { useEffect } from "react";
// Import the new PillNav component
import PillNav from "./PillNav"; 

export default function HeroSection() {
    // Define the navigation items for the PillNav component
    const navItems = [
        { label: "Home", href: "#" },
        { label: "What We Provide", href: "#solutions" }, 
        { label: "About", href: "#" },
        { label: "Our Brands", href: "#" },
        { label: "Contact Us", href: "#contact", isButton: true } 
    ];

    // Smooth scrolling
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }, []);

    // Custom style for the logo background to match your site's design
    const logoBgStyle = {
        background: 'transparent',
        border: 'none',
        padding: '0px'
    };

    return (
        <section className="bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] w-full bg-no-repeat bg-cover bg-center text-sm pt-20 pb-44 font-[Poppins] overflow-hidden"> 
            
            {/* Logo positioned separately at the top left - moved slightly up and left */}
            <div className="absolute top-[-8px] left-[-4px] z-[1001] px-4 md:px-16 lg:px-24 xl:px-32">
                <a
                    href="#"
                    aria-label="Home"
                    className="inline-flex items-center justify-center overflow-hidden transition-all duration-300" 
                    style={logoBgStyle}
                >
                    <img 
                        src="/logon.png" 
                        alt="OneWholesale Logo" 
                        className="h-24 md:h-28 w-auto object-contain block" 
                    />
                </a>
            </div>

            {/* The PillNav component is now for the pills only */}
            <PillNav items={navItems} />

            {/* Hero Section */}
            <motion.div
                className="flex flex-col md:flex-row items-center md:items-start justify-between mt-16 md:mt-24 px-6 md:px-16 lg:px-24 xl:px-32"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                {/* Text Section */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left md:w-1/2 md:mt-0 md:mr-10 lg:mr-20"> 
                    <motion.h5
                        className="text-4xl md:text-6xl font-semibold max-w-[700px] leading-tight"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        Empowering Rural India with Smart Agri Solutions
                    </motion.h5>

                    <motion.p
                        className="text-sm md:text-base mt-6 text-gray-700 max-w-lg"
                        initial={{ opacity: 0, y: 0 }} 
                        animate={{ opacity: 1, y: [-4, 4] }} 
                        transition={{ 
                            delay: 0.6,
                            y: { 
                                duration: 3,
                                repeat: Infinity,
                                repeatType: "reverse", 
                                ease: "easeInOut",
                            },
                            opacity: {
                                duration: 0.5,
                                ease: "easeOut",
                            }
                        }}
                    >
                        OneWholesale bridges innovation, access, and trust — delivering agri-tech solutions that
                        empower farmers, FPOs, and partners across India.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 mt-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                    >
                        <button className="bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-full font-medium transition">
                            Get Started
                        </button>

                        <button className="flex items-center gap-2 border border-slate-300 hover:bg-slate-200/30 rounded-full px-6 py-3 mt-2 sm:mt-0">
                            <span>Learn More</span>
                            <svg
                                width="6"
                                height="8"
                                viewBox="0 0 6 8"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M1.25.5 4.75 4l-3.5 3.5"
                                    stroke="#050040"
                                    strokeOpacity=".4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                    </motion.div>
                </div>

                {/* Image Section */}
                <motion.div
                    className="md:w-1/2 flex justify-center md:justify-end pr-0 md:pr-8 lg:pr-4 xl:pr-0 md:mr-[-40px] lg:mr-[-60px]"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                    <img
                        src="/5.jpg"
                        alt="Hero Illustration"
                        className="rounded-2xl shadow-2xl hover:shadow-blue-300/50 transition duration-300 max-w-sm md:max-w-md"
                    />
                </motion.div>
            </motion.div>

            {/* What We Provide Section */}
            <section id="solutions" className="mt-32 md:mt-44 px-4 md:px-20 lg:px-32">
                <motion.h2
                    className="text-3xl md:text-5xl font-semibold text-center mb-12"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    What We Provide
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-8">
                    <motion.div
                        className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
                        whileHover={{ scale: 1.03 }}
                    >
                        <h3 className="text-xl font-semibold mb-3 text-black">For Farmers</h3>
                        <p className="text-gray-700 text-sm leading-relaxed">
                            Delivering essential agri inputs and digital tools for better yields, timely insights, and easy doorstep access.
                        </p>
                    </motion.div>

                    <motion.div
                        className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
                        whileHover={{ scale: 1.03 }}
                    >
                        <h3 className="text-xl font-semibold mb-3 text-black">For FPOs</h3>
                        <p className="text-gray-700 text-sm leading-relaxed">
                            Empowering FPOs through Agri-Facility Centres that improve production, logistics, and financial sustainability.
                        </p>
                    </motion.div>

                    <motion.div
                        className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
                        whileHover={{ scale: 1.03 }}
                    >
                        <h3 className="text-xl font-semibold mb-3 text-black">For Agri-Partners</h3>
                        <p className="text-gray-700 text-sm leading-relaxed">
                            Connecting agri brands, startups, and innovators to the last-mile network through a trusted, hybrid model.
                        </p>
                    </motion.div>
                </div>
            </section>
        </section>
    );
}
