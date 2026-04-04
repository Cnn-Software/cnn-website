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
          className="max-w-5xl bg-black/40 p-8 md:p-12 lg:p-16 rounded-2xl border border-white/10 shadow-2xl"
        >
          <motion.div
            variants={fadeIn}
            className="text-xs md:text-sm uppercase tracking-widest text-white/80 mb-6 flex items-center gap-3"
          >
            <span className="w-8 h-[1px] bg-white/50" />
            Premium Estate Development — Awka, Anambra State
          </motion.div>

          <motion.h1
            variants={fadeIn}
            className="text-3xl pr-10 md:pr-0 md:text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-8 leading-[1.05]"
          >
            CNN Urban Villa.
            <br />
            Where Your{" "}
            <span className="text-[#ff790a] inline-block relative overflow-hidden align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={phrases[index]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  className="block"
                >
                  {phrases[index]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeIn}
            className="text-base md:text-lg text-white/80 max-w-2xl mb-12 leading-relaxed"
          >
            A master-planned residential enclave in the Government Reserved
            Area. Uncompromising security, modern infrastructure, and
            exceptional investment value in the heart of Awka.
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="flex flex-col sm:flex-row gap-4"
          >
            <CustomPillButton
              text="Explore the Estate"
              href="/"
              className="rounded-md bg-white text-[#ff790a] font-semibold hover:bg-accent hover:text-accent-foreground h-14 px-8 text-sm font-medium tracking-wide uppercase"
            />

            <CustomPillButton
              text="Book Inspection"
              href="/contact"
              className="rounded-md border-white text-white hover:bg-white hover:text-black h-14 px-8 text-sm font-medium tracking-wide uppercase bg-transparent"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
