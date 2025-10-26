"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Lenis from "@studio-freight/lenis";

export default function Footer() {
  // ✅ Initialize Lenis smooth scroll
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

  return (
    <footer className="relative px-6 pt-12 md:px-16 lg:px-36 w-full text-gray-800 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] bg-cover bg-center bg-no-repeat overflow-hidden">
      <motion.div
        className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-400 pb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* Logo & Description */}
        <div className="md:max-w-96">
          <img
            alt="Onewholesale Logo"
            className="h-15"
            src="logo1.png"
          />
          <p className="mt-6 text-sm text-gray-700">
            Onewholesale is committed to providing quality products and services with seamless online experience for businesses and individuals.
          </p>
          <div className="flex items-center gap-2 mt-4">
            <img
              src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/googlePlayBtnBlack.svg"
              alt="google play"
              className="h-10 w-auto border border-gray-300 rounded hover:shadow-lg transition-all duration-300"
            />
            <img
              src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/appleStoreBtnBlack.svg"
              alt="app store"
              className="h-10 w-auto border border-gray-300 rounded hover:shadow-lg transition-all duration-300"
            />
          </div>
        </div>

        {/* Links */}
        <div className="flex-1 flex items-start md:justify-end gap-20 md:gap-40">
          <div>
            <h2 className="font-semibold mb-5 text-gray-900">Company</h2>
            <ul className="text-sm space-y-2">
              <li>
                <a className="hover:text-black transition-colors" href="#">Home</a>
              </li>
              <li>
                <a className="hover:text-black transition-colors" href="#">About us</a>
              </li>
              <li>
                <a className="hover:text-black transition-colors" href="#">Contact us</a>
              </li>
              <li>
                <a className="hover:text-black transition-colors" href="#">Privacy policy</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold mb-5 text-gray-900">Get in touch</h2>
            <div className="text-sm space-y-2 text-gray-700">
              <p>+91 98765 43210</p>
              <p>contact@onewholesale.in</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Copyright */}
      <motion.p
        className="pt-4 text-center text-sm text-gray-600 pb-5"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Copyright © {new Date().getFullYear()} <span className="font-semibold">Onewholesale</span>. All Rights Reserved.
      </motion.p>

      {/* Background Glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-green-200/20 rounded-full blur-3xl -z-10"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </footer>
  );
}
