"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import CustomPillButton from "../ui/CustomPillButton";
import { fadeIn, staggerContainer } from "@/app/constants";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "40%"]);
  const heroOpacity = useTransform(heroScroll, [0, 1], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{
          y: heroY,
          opacity: heroOpacity,
        }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2400"
          alt="Aerial view of CNN Urban Villa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 ">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-5xl"
        >
          <motion.div
            variants={fadeIn}
            className="font-mono text-sm uppercase tracking-widest text-white/80 mb-6 flex items-center gap-3"
          >
            <span className="w-8 h-[1px] bg-white/50" />
            Premium Estate Development — Awka, Anambra State
          </motion.div>
          <motion.h1
            variants={fadeIn}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-8 leading-[1.05]"
          >
            CNN Urban Villa.
            <br />
            Where Vision Meets Ground.
          </motion.h1>
          <motion.p
            variants={fadeIn}
            className="text-lg md:text-xl text-white/80 max-w-2xl mb-12 leading-relaxed"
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
              className="rounded-none bg-white text-black hover:bg-accent hover:text-accent-foreground h-14 px-8 text-sm font-medium tracking-wide uppercase"
            />

            <CustomPillButton
              text="Book Inspection"
              href="/contact"
              className="rounded-none border-white text-white hover:bg-white hover:text-black h-14 px-8 text-sm font-medium tracking-wide uppercase bg-transparent backdrop-blur-sm"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
