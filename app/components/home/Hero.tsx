import { motion } from "framer-motion";
import { ArrowUpRight, Star, PlayCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import WelcomeQuote from "./WelcomeQuote";
import HeroImage from "./HeroImage";
export function Hero() {
  return (
    <section className="relative pt-28 md:pt-32 pb-16 md:pb-24 px-4 md:px-6 overflow-hidden bg-canvas">
      {/* Mesh gradient background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-b from-cream via-canvas to-canvas" />

        <div className="absolute -top-40 -left-32 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute top-[40%] left-[20%] w-[400px] h-[400px] rounded-full bg-[#ffd9b8]/40 blur-[120px]" />
        <div className="absolute bottom-0 right-[20%] w-[450px] h-[450px] rounded-full bg-primary/10 blur-[110px]" />
        {/* Subtle grain via dots overlay */}
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #000 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Top tagline pill */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="flex justify-center mb-6 md:mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-black/5 rounded-md px-3 py-1.5 text-xs shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff790a]" />
            <span className="text-ink-mid font-medium">
              Unveiling a new chapter of Urban lifestyle in Awka
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="text-center text-[44px] sm:text-6xl md:text-7xl lg:text-[88px] font-display font-semibold text-ink leading-[1] tracking-[-0.02em] text-balance max-w-5xl mx-auto"
        >
           Build <span className="">your dream</span> Home.
            
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-base md:text-xl text-ink-mid mt-6 md:mt-7 max-w-2xl mx-auto leading-relaxed"
        >
          CNN Developers build modern, fully-serviced estates in Anambra —
          engineered for the families, founders and dreamers shaping the next
          Nigeria.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="mt-9 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            href="/estate"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black hover:bg-primary text-white px-6 py-3.5 rounded-lg font-medium text-sm transition-colors min-h-[48px]"
          >
            Explore our estates
            <ArrowUpRight
              size={16}
              className="group-hover:rotate-45 transition-transform duration-300"
            />
          </Link>
          <Link
            href="/contact"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/80 backdrop-blur-sm hover:bg-white text-ink px-6 py-3.5 rounded-lg font-medium text-sm transition-colors min-h-[48px] border border-black/10"
          >
            <PlayCircle size={16} className="text-[#ff790a]" />
            Watch site tour
          </Link>
        </motion.div>

        {/* Social proof row */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
            delay: 0.45,
          }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3 text-xs md:text-sm text-ink-mid"
        >
          <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-black/5 rounded-md px-3 py-1.5">
            <CheckCircle2 size={14} className="text-[#ff790a]" /> Integrity Driven 
          </span>
          <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-black/5 rounded-md px-3 py-1.5">
            <CheckCircle2 size={14} className="text-[#ff790a]" /> Technology Powered
          </span>
          <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-black/5 rounded-md px-3 py-1.5">
            <CheckCircle2 size={14} className="text-[#ff790a]" /> Government Backed
          </span>
        </motion.div>

        <WelcomeQuote />

        {/* Hero image */}
        <HeroImage />
      </div>
    </section>
  );
}
