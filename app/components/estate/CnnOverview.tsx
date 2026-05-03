"use client";

import { fadeIn } from "@/app/constants";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import ImageBlock from "../ImageBlock";

type ImageConfig = {
  src: string;
  alt: string;
  className: string;
  y: any;
  delay: number;
  bordered?: boolean;
};

const CnnOverview = () => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // soften parallax on mobile (key performance win)
  const y1 = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  const images: ImageConfig[] = [
    {
      src: "/model-1.png",
      alt: "Aerial estate view",
      className:
        "top-0 left-[5%] w-[52%] sm:w-[45%] md:w-[35%] aspect-4/3 z-30",
      y: y1,
      delay: 0.1,
    },
    {
      src: "/model-2.png",
      alt: "Estate infrastructure",
      className:
        "top-[6%] right-[4%] sm:right-[8%] w-[48%] sm:w-[40%] md:w-[30%] aspect-3/4 z-20",
      y: y2,
      delay: 0.2,
    },
    {
      src: "/model-3.png",
      alt: "Land development",
      className:
        "top-[34%] left-[18%] sm:left-[28%] w-[32%] sm:w-[25%] md:w-[18%] aspect-square z-40",
      y: y3,
      delay: 0.35,
    },
    {
      src: "/model-4.png",
      alt: "Construction progress",
      className:
        "top-[48%] sm:top-[42%] right-[3%] w-[50%] sm:w-[42%] md:w-[32%] aspect-video z-30",
      y: y1,
      delay: 0.45,
    },
    {
      src: "/model-5.png",
      alt: "Estate landscape",
      className:
        "bottom-[18%] sm:bottom-[20%] left-[3%] w-[45%] sm:w-[38%] md:w-[28%] aspect-4/3 z-20",
      y: y2,
      delay: 0.55,
    },
    {
      src: "/model-6.png",
      alt: "Estate detail",
      className:
        "bottom-[10%] hidden md:block left-[48%] w-[22%] md:w-[16%] aspect-3/4 z-50",
      y: y3,
      delay: 0.65,
      bordered: true,
    },
  ];

  return (
    <section
      ref={ref}
      className="relative pb-24 pt-24 md:py-32 lg:pt-48 overflow-hidden bg-[#141414]"
    >
      {/* top line */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-[#ff790a] to-transparent opacity-30" />

      {/* header */}
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeIn}
          className="max-w-3xl mb-16 md:mb-20"
        >
          <p className="font-mono text-[10px] sm:text-xs uppercase tracking-widest mb-5 text-[#ff790a]">
            The Experience
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.1] text-[#f0f0f0]">
            More Than Land.
            <br />
            A Lifestyle Engineered.
          </h2>

          <p className="text-base sm:text-lg mt-6 md:mt-8 max-w-xl text-[#888]">
            Every detail of CNN Urban Villa has been designed to create an
            environment where security, beauty, and modern infrastructure
            converge seamlessly.
          </p>
        </motion.div>
      </div>

      {/* image stage */}
      <div className="relative w-full h-[520px] sm:h-[600px] md:h-[700px] lg:h-[800px]">
        {images.map((img, i) => (
          <ImageBlock key={img.src} {...img} className={img.className} />
        ))}

        {/* accents (kept but stabilized) */}
        <div className="absolute top-[18%] right-[38%] w-12 sm:w-16 h-[1px] bg-[#ff790a]/25" />
        <div className="absolute bottom-[28%] left-[50%] w-px h-12 sm:h-16 bg-[#ff790a]/25" />
        <div className="absolute top-[58%] left-[20%] w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#ff790a]/40" />
      </div>

      {/* footer strip */}
      <div className="container mx-auto px-4 relative z-10 mt-12 md:mt-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeIn}
          className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:pt-12 border-t border-white/10"
        >
          <p className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#555]">
            Aguaba GRA, Awka Capital Territory
          </p>
          <p className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#ff790a]/60">
            Now Selling
          </p>
        </motion.div>
      </div>

      {/* bottom line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-[#ff790a] to-transparent opacity-30" />
    </section>
  );
};

export default CnnOverview;