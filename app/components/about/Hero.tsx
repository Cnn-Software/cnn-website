import { fadeIn, staggerContainer } from "@/app/constants";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 1], [1, 0]);
  return (
    <section
      ref={heroRef}
      className="relative pt-40 pb-24 lg:pt-52 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle blurred background */}
      <motion.div
        style={{
          y: heroY,
          opacity: heroOpacity,
        }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <div
          className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px]"
          style={{
            backgroundColor: "rgba(255, 121, 10, 0.05)",
          }}
        />
        <div
          className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[100px]"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.03)",
          }}
        />
      </motion.div>

      <div className="container mx-auto relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            variants={fadeIn}
            className="font-mono text-xs uppercase tracking-widest mb-6"
            style={{
              color: "#ff790a",
            }}
          >
            About CNN Developers
          </motion.div>
          <motion.h1
            variants={fadeIn}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[1.05]"
          >
            The People Behind the Vision.
          </motion.h1>
          <motion.p
            variants={fadeIn}
            className="text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto"
            style={{
              color: "#888888",
            }}
          >
            We are a premier real estate development firm dedicated to
            transforming the Nigerian landscape through structured, secure, and
            sustainable estate projects.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
