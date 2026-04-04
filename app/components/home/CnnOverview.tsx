import { fadeIn } from "@/app/constants";
import { motion, useScroll, useTransform } from "framer-motion";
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

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  const images: ImageConfig[] = [
    {
      src: "/model-1.png",
      alt: "Aerial estate view",
      className: "top-0 left-[5%] w-[45%] md:w-[35%] aspect-4/3 z-30",
      y: y1,
      delay: 0.1,
    },
    {
      src: "/model-2.png",
      alt: "Estate infrastructure",
      className: "top-[8%] right-[8%] w-[40%] md:w-[30%] aspect-3/4 z-20",
      y: y2,
      delay: 0.2,
    },
    {
      src: "/model-3.png",
      alt: "Land development",
      className: "top-[38%] left-[28%] w-[25%] md:w-[18%] aspect-square z-40",
      y: y3,
      delay: 0.35,
    },
    {
      src: "/model-4.png",
      alt: "Construction progress",
      className: " top-[42%] lg:top-[-20%] right-[3%] w-[42%] md:w-[32%] aspect-video z-30",
      y: y1,
      delay: 0.45,
    },
    {
      src: "/model-5.png",
      alt: "Estate landscape",
      className: "bottom-[20%] left-[3%] w-[38%] md:w-[28%] aspect-4/3 z-20",
      y: y2,
      delay: 0.55,
    },
    {
      src: "/model-6.png",
      alt: "Estate detail",
      className: "bottom-[12%] hidden md:block left-[48%] w-[22%] md:w-[16%] aspect-3/4 z-50",
      y: y3,
      delay: 0.65,
      bordered: true,
    },
  ];

  return (
    <section
      ref={ref}
      className="relative pb-24 py-32 lg:pt-48 overflow-hidden bg-[#141414]"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-[#ff790a] to-transparent opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="max-w-3xl mb-20"
        >
          <p className="font-mono text-xs uppercase tracking-widest mb-6 text-[#ff790a]">
            The Experience
          </p>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05] text-[#f0f0f0]">
            More Than Land.
            <br />A Lifestyle Engineered.
          </h2>

          <p className="text-lg mt-8 max-w-xl text-[#888]">
            Every detail of CNN Urban Villa has been designed to create an
            environment where security, beauty, and modern infrastructure
            converge seamlessly.
          </p>
        </motion.div>
      </div>

      <div className="relative w-full h-150 md:h-175 lg:h-200">
       {images.map((img, i) => (
  <ImageBlock
    key={i}
    {...img}
    className={`${img.className}`}
  />
))}

        <div className="absolute top-[20%] right-[42%] w-16 h-0.75 bg-[#ff790a]/25" />
        <div className="absolute bottom-[30%] left-[52%] w-px h-16 bg-[#ff790a]/25" />
        <div className="absolute top-[60%] left-[22%] w-2 h-2 bg-[#ff790a]/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10 mt-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeIn}
          className="flex flex-col md:flex-row justify-between items-end gap-8 md:pt-12 border-t border-white/10"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#555]">
            CNN Urban Villa — Awka, Anambra State
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-[#ff790a]/60">
            Now Selling
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-[#ff790a] to-transparent opacity-30" />
    </section>
  );
};

export default CnnOverview;
