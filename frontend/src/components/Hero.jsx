import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: "easeOut" },
  },
});

const Hero = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 "
      >
        <source src="/background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-invest-black/90 z-10" />

      {/* Hero Content */}
      <motion.div
        className="relative z-20 flex flex-col justify-center h-full px-6 md:px-20 text-invest-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 bg-gradient-to-r from-invest-orange to-white bg-clip-text text-transparent"
          variants={fadeUp(0.2)}
        >
          Welcome To Braymont Asset Group
        </motion.h1>

        <motion.h2
          className="text-xl md:text-2xl font-medium mb-6 text-gray-200"
          variants={fadeUp(0.4)}
        >
          Premier Investment Company Based In The United Kingdom
        </motion.h2>

        <motion.p
          className="max-w-2xl text-invest-silver text-base md:text-lg mb-10 leading-relaxed"
          variants={fadeUp(0.6)}
        >
          We are dedicated to delivering world-class services in wealth
          management, asset management, real estate, and marketing helping
          clients achieve sustainable growth and lasting success.
        </motion.p>
        
        <motion.div className="flex flex-wrap gap-4" variants={fadeUp(0.8)}>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-invest-orange px-6 py-3 text-sm font-bold uppercase tracking-wide text-invest-black transition-all hover:bg-white"
          >
            Book a consultation
          </Link>

          <Link
            to="/about"
            className="group inline-flex items-center gap-2 rounded-lg border border-invest-white/70 px-6 py-3 text-sm font-bold uppercase tracking-wide text-invest-white transition-all hover:border-invest-orange hover:text-invest-orange"
          >
            About us
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>
    
      </motion.div>

      {/* Floating scroll hint */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-invest-silver text-sm z-20"
      >
        ↓ Scroll to explore
      </motion.div>
    </section>
  );
};

export default Hero;
