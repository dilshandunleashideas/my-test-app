"use client";

import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { useCallback } from "react";
import { FaDollarSign, FaChartLine, FaCogs, FaTruckMoving } from "react-icons/fa";

export default function Banner() {
  const particlesInit = useCallback(async (engine: any) => {
    await loadFull(engine);
  }, []);

  const tags = [
    { label: "Finance", icon: FaDollarSign },
    { label: "Sales", icon: FaChartLine },
    { label: "Operations", icon: FaCogs },
    { label: "Supply Chain", icon: FaTruckMoving },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
        duration: 0.6,
        type: "spring",
        bounce: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.3,
        duration: 0.7,
      },
    },
  };

  return (
    <section className="relative w-full min-h-screen text-[#005c64] overflow-hidden bg-white px-6 py-12 flex items-center justify-center">
      {/* Particle Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        className="absolute inset-0 z-0"
        options={{
          background: { color: "transparent" },
          fpsLimit: 60,
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" } },
            modes: { repulse: { distance: 100, duration: 0.4 } },
          },
          particles: {
            color: { value: ["#005c64", "#09a79e", "#99b0bb"] },
            links: {
              color: "#005c64",
              distance: 150,
              enable: true,
              opacity: 0.4,
              width: 1,
            },
            move: { enable: true, speed: 1.2, outModes: { default: "bounce" } },
            number: { value: 60, density: { enable: true, area: 800 } },
            opacity: { value: 0.6 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 5 } },
          },
          detectRetina: true,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8 items-center">
        {/* Left column */}
        <motion.div
          className="w-full mx-auto md:mx-0"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Heading */}
          <motion.h1
            className="text-4xl sm:text-6xl font-extrabold leading-tight"
            variants={itemVariants}
          >
            AI Powered Actionable
          </motion.h1>
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-[#005c64] via-[#09a79e] to-[#99b0bb]"
            style={{ backgroundClip: "text", WebkitBackgroundClip: "text" }}
          >
            Data Intelligence
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg sm:text-xl text-black"
          >
            Intelligence platform that turns siloed data into real-time, actionable insights across
          </motion.p>

          {/* Tags */}
          <motion.div
            variants={itemVariants}
            className="mt-4 flex flex-wrap gap-2 items-center "
          >
            {tags.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full  bg-[#e0f7f7] border border-[#b0d9d9] text-[#007a7a]  text-sm font-medium cursor-default select-none shadow-sm transition hover:bg-[#c4f0f0] hover:scale-105 transform"
                style={{ minWidth: "max-content" }}
              >
                <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[#00b8b8] text-white text-xs shadow flex-shrink-0">
                  <Icon className="w-3 h-3" />
                </div>
                {label}
              </div>
            ))}
          </motion.div>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex gap-5 flex-wrap"
          >
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 text-base font-semibold tracking-wide uppercase text-[#005c64] bg-[#e0f3f3] shadow-[4px_4px_12px_rgba(0,0,0,0.1),-4px_-4px_12px_rgba(255,255,255,0.7)] hover:shadow-[2px_2px_6px_rgba(0,0,0,0.15),-2px_-2px_6px_rgba(255,255,255,0.8)] transition-all duration-200 rounded-none focus:outline-none"
            >
              Request a Demo
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 text-base font-semibold tracking-wide uppercase text-white bg-[#005c64] shadow-[4px_4px_12px_rgba(0,0,0,0.1),-4px_-4px_12px_rgba(255,255,255,0.7)] hover:shadow-[2px_2px_6px_rgba(0,0,0,0.15),-2px_-2px_6px_rgba(255,255,255,0.8)] transition-all duration-200 rounded-none focus:outline-none"
            >
              Try Sandbox
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right column - Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
          className="flex justify-center md:justify-end"
        >
          <img
            src="/Cubix_with_name-removebg-preview.png"
            alt="Logo"
            className="w-48 sm:w-64 md:w-72 object-contain"
            draggable={false}
          />
        </motion.div>
      </div>
    </section>
  );
}
