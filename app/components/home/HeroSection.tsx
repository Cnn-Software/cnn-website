"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import CustomPillButton from "../ui/CustomPillButton";
import { fadeIn, staggerContainer } from "@/app/constants";

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Video ready state (first frame loaded)
  const [videoReady, setVideoReady] = useState(false);

  // Text rotation
  const phrases = [
    "Dream Takes Root.",
    "Dream Becomes Home.",
    "Dream Becomes Reality.",
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoReady(true)}
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/hero-playback.mp4" type="video/mp4" />
        </video>

        <img
          src="/hero-video-placeholder.png"
          alt=""
          className={`absolute inset-0 w-full h-full object-cover z-10 transition-opacity duration-700 ${
            videoReady ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        />

        <div className="absolute inset-0 bg-black/50 z-20" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl py-20"
        >
          {/* Top Label */}
          <motion.div
            variants={fadeIn}
            className="text-xs md:text-sm uppercase tracking-[0.25em] text-white/60 mb-8 flex items-center gap-4"
          >
            <span className="w-10 h-[1px] bg-[#ff790a]" />
            Premium Estate Development — Awka, Anambra State
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeIn}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05] mb-10"
          >
            CNN Urban Villa.
            <br />
            Where Your{" "}
            <span className="text-[#ff790a] h-20 inline-block relative overflow-hidden align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={phrases[index]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                  className="block"
                >
                  {phrases[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeIn}
            className="text-base md:text-lg text-white/70 max-w-xl mb-12 leading-relaxed"
          >
            A master-planned residential enclave in the Government Reserved
            Area. Uncompromising security, modern infrastructure, and
            exceptional investment value in the heart of Awka.
          </motion.p>

          {/* Actions */}
          <motion.div
            variants={fadeIn}
            className="flex flex-col sm:flex-row gap-4"
          >
            <CustomPillButton
              text="Explore the Estate"
              href="/"
              className="rounded-md bg-white text-[#ff790a] font-semibold h-14 px-8 text-sm tracking-wide uppercase"
            />

            <CustomPillButton
              text="Book Inspection"
              href="/contact"
              className="rounded-md border border-white/40 text-white hover:bg-white hover:text-black h-14 px-8 text-sm tracking-wide uppercase bg-transparent"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
