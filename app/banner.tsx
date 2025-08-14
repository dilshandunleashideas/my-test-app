"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import {
  FaCloud,
  FaGamepad,
  FaGraduationCap,
  FaHeartbeat,
  FaChartLine,
  FaBookmark,
  FaLaptop, FaCamera, FaTools
} from "react-icons/fa";

interface Star {
  top: string;
  left: string;
  size: number;
  delay: number;
}

export default function HeroSection() {
  const floatingDots = [
    { top: "10%", left: "30%" },
    { top: "20%", left: "70%" },
    { top: "70%", left: "20%" },
    { top: "80%", left: "80%" },
    { top: "40%", left: "90%" },
  ];

  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const generateStars = (count: number) => {
      const starsArray: Star[] = [];
      for (let i = 0; i < count; i++) {
        starsArray.push({
          top: Math.random() * 100 + "%",
          left: Math.random() * 100 + "%",
          size: Math.random() * 2 + 1,
          delay: Math.random() * 5,
        });
      }
      return starsArray;
    };

    setStars(generateStars(50));
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [0, 1], [8, -8]);
  const rotateY = useTransform(mouseX, [0, 1], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set(e.clientX / innerWidth);
    mouseY.set(e.clientY / innerHeight);
  };

  return (
    <section
      className="relative overflow-hidden min-h-screen bg-gradient-to-r from-[#0b234a] via-[#0d2855] to-[#0b1c38] animate-gradient"
      onMouseMove={handleMouseMove}
    >
      {/* Starfield */}
      {stars.map((star, i) => (
        <motion.span
          key={i}
          className="absolute bg-white rounded-full"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            opacity: 0.7,
          }}
          animate={{ y: ["0%", "100%"], opacity: [0.7, 0, 0.7] }}
          transition={{
            duration: 10 + star.size,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}

      {/* Main Container */}
      <motion.div
        className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-0 min-h-screen"
        style={{ rotateX, rotateY }}
      >
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="z-10 max-w-xl w-full text-white text-center lg:text-left"
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight drop-shadow-[0_0_30px_rgba(255,165,0,0.25)]">
            <span className="text-orange-500 animate-pulse">We Craft </span>
            Digital Excellence
          </h1>
          <p className="text-gray-400 mt-3 text-lg">That Transform Industries</p>
          <p className="mt-6 text-gray-300 leading-relaxed">
            From immersive XR experiences to cutting-edge SaaS platforms, We
            transform visionary concepts into revolutionary digital products
            that define the future.
          </p>

          {/* Services */}
          <div className="mt-6 flex flex-wrap gap-3 items-center justify-center lg:justify-start">
            <span className="text-orange-500 font-semibold">SERVICES:</span>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: <FaCloud />, text: "Cloud" },
                { icon: <FaCloud />, text: "AI/ML" },
                { icon: <FaCloud />, text: "XR" },
                { icon: <FaGamepad />, text: "Gaming" },
                { icon: <FaGraduationCap />, text: "EdTech" },
              ].map((service, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.1,
                    rotate: 2,
                    boxShadow: "0 0 25px rgba(255,165,0,0.4)",
                  }}
                  className="flex items-center gap-2 bg-gray-800/60 px-4 py-2 rounded-lg border border-gray-700 text-white backdrop-blur-sm transition-all"
                >
                  <span className="text-xl text-orange-400">{service.icon}</span>
                  <span className="text-sm">{service.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side Floating Visuals */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative w-[260px] sm:w-[320px] md:w-[400px] h-[260px] sm:h-[320px] md:h-[400px] flex items-center justify-center mt-10 lg:mt-0 overflow-visible"
        >
          {/* Central circle */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute w-[140px] sm:w-[180px] md:w-[200px] h-[140px] sm:h-[180px] md:h-[200px] rounded-full bg-gradient-to-b from-gray-700/40 to-gray-900/50 border border-gray-700 flex items-center justify-center shadow-[0_0_50px_rgba(255,165,0,0.2)] animate-pulse"
          >
            <FaLaptop className="text-4xl sm:text-5xl md:text-6xl text-gray-300" />
          </motion.div>

          {/* Floating Dots */}
          {floatingDots.map((dot, i) => (
            <motion.span
              key={i}
              className="absolute w-1.5 sm:w-2 h-1.5 sm:h-2 bg-orange-500 rounded-full shadow-[0_0_15px_rgba(255,165,0,0.8)]"
              style={{ top: dot.top, left: dot.left }}
              animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1] }}
              transition={{ duration: 2 + i, repeat: Infinity }}
            />
          ))}

          {/* Floating Icons */}
          {[
            { icon: <FaGamepad />, top: "-15%", left: "50%" },
            { icon: <FaGraduationCap />, top: "20%", left: "10%" },
            { icon: <FaBookmark />, top: "20%", left: "100%" },
            { icon: <FaHeartbeat />, top: "100%", left: "20%" },
            { icon: <FaChartLine />, top: "80%", left: "80%" },
            { icon: <FaCamera />, top: "40%", left: "0%" },     // New Icon 1
            { icon: <FaTools />, top: "60%", left: "-10%" },      // New Icon 2
          ]
            .map((item, index) => (
              <motion.div
                key={index}
                className="absolute bg-gray-800/40 border border-gray-700 p-2 sm:p-3 rounded-lg backdrop-blur-md -translate-x-1/2 -translate-y-1/2"
                style={{ top: item.top, left: item.left }}
                animate={{ y: [0, 10, 0], rotate: [0, 3, -3, 0] }}
                transition={{ duration: 3.5, delay: index * 0.5, repeat: Infinity }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-orange-400 text-lg sm:text-xl md:text-2xl drop-shadow-[0_0_15px_rgba(255,165,0,0.6)]">
                  {item.icon}
                </div>
              </motion.div>
            ))}

          {/* Floating Cards */}
          {[
            { title: "SaaS", desc: "Analytics", top: "0%", left: "0%" },
            { title: "XR", desc: "Immersive UI", top: "-20%", left: "100%" },
            { title: "Gaming", desc: "Multiplayer", top: "100%", left: "100%" },
          ].map((card, index) => (
            <motion.div
              key={index}
              className="absolute bg-gray-800/40 border border-gray-700 rounded-lg px-3 sm:px-4 py-2 sm:py-3 shadow-xl backdrop-blur-lg text-center -translate-x-1/2 -translate-y-1/2 w-[100px] sm:w-[140px] md:w-auto"
              style={{ top: card.top, left: card.left }}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4 + index, repeat: Infinity }}
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255,165,0,0.4)" }}
            >
              <h3 className="text-orange-400 text-xs sm:text-sm md:text-lg font-semibold">
                {card.title}
              </h3>
              <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Background Gradient Animation */}
      <style jsx>{`
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradientAnimation 15s ease infinite;
        }
        @keyframes gradientAnimation {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </section>
  );
}
