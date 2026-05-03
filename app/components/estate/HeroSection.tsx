"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Play } from "lucide-react";

const easing = {
  smooth: [0.65, 0, 0.35, 1] as [number, number, number, number],
  bounce: [0.68, -0.55, 0.265, 1.55],
};

const HeroSectionV2 = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  const videoY = useTransform(scrollY, [0, 1000], [0, 300]);
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const contentY = useTransform(scrollY, [0, 400], [0, 100]);

  const isLoadedRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const markAsLoaded = () => {
      if (!isLoadedRef.current) {
        isLoadedRef.current = true;
        setIsVideoLoaded(true);
      }
    };

    if (video.readyState >= 3) {
      markAsLoaded();
      return;
    }

    const events = ["loadeddata", "canplay", "canplaythrough"];
    events.forEach((event) => video.addEventListener(event, markAsLoaded));

    const timeout = setTimeout(markAsLoaded, 3000);

    return () => {
      events.forEach((event) => video.removeEventListener(event, markAsLoaded));
      clearTimeout(timeout);
    };
  }, []);

  const phrases = ["Takes Root", "Becomes Home", "Turns Real"];

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [prefersReducedMotion]);

  const titleWords = "CNN Urban Villa".split(" ");

  return (
    <section
      ref={containerRef}
      className="relative h-dvh min-h-140 md:min-h-150 pt-28 md:pt-40 w-full overflow-hidden bg-stone-950"
    >
      {/* VIDEO */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: prefersReducedMotion ? 0 : videoY }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
            isVideoLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >
          <source src="/videos/hero-playback.mp4" type="video/mp4" />
        </video>

        {/* overlays */}
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/80 z-10" />
        <div className="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-transparent z-10" />

        {/* grain */}
        <div
          className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </motion.div>

      {/* CONTENT */}
      <motion.div
        className="relative z-20 h-full flex flex-col justify-center"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <div className="container mx-auto px-5 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-end pb-16 md:pb-20">
            <div className="lg:col-span-8 space-y-6 md:space-y-8">
              
              {/* LOCATION TAG */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: easing.smooth, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10"
              >
                <span className="w-2 h-2 rounded-full bg-[#ff790a] animate-pulse" />
                <span className="text-[10px] sm:text-xs font-medium tracking-widest text-white/80 uppercase">
                  Aguaba GRA, Awka, Anambra
                </span>
              </motion.div>

              {/* TITLE */}
              <div className="space-y-2">
                <div className="overflow-hidden">
                  <motion.h1
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1,
                      ease: easing.smooth,
                      delay: 0.4,
                    }}
                    className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-[1.05] md:leading-[0.9]"
                  >
                    {titleWords.map((word, i) => (
                      <span key={i} className="inline-block mr-3 sm:mr-4">
                        {word}
                      </span>
                    ))}
                  </motion.h1>
                </div>

                {/* SUBTEXT */}
                <div className="overflow-hidden pt-3 md:pt-4">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1,
                      ease: easing.smooth,
                      delay: 0.6,
                    }}
                    className="flex flex-col gap-y-2"
                  >
                    <span className="text-xl sm:text-2xl md:text-4xl lg:text-5xl text-white/70 md:text-white/40 font-light">
                      Where Your Dream
                    </span>

                    <div className="relative h-[1.6em] md:h-[1.8em]">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={currentPhrase}
                          initial={{ y: 40, opacity: 0, rotateX: -90 }}
                          animate={{ y: 0, opacity: 1, rotateX: 0 }}
                          exit={{ y: -40, opacity: 0, rotateX: 90 }}
                          transition={{ duration: 0.5, ease: easing.smooth }}
                          className="absolute inset-0 text-xl sm:text-2xl md:text-4xl lg:text-5xl text-[#ff790a] font-light"
                        >
                          {phrases[currentPhrase]}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* DESCRIPTION */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: easing.smooth, delay: 0.8 }}
                className="text-sm sm:text-base md:text-xl text-white md:text-white/60 max-w-md md:max-w-xl leading-relaxed font-light"
              >
                A master-planned residential enclave in a Government Reserved
                Area. Uncompromising security meets contemporary African
                architecture.
              </motion.p>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: easing.smooth, delay: 1 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-3 md:pt-4"
              >
                <button className="group relative px-6 py-3 md:px-8 md:py-4 bg-white text-stone-950 rounded-full font-medium text-sm tracking-wide overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98]">
                  <span className="relative z-10 flex items-center gap-2">
                    Explore the Estate
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      →
                    </motion.span>
                  </span>
                  <div className="absolute inset-0 bg-[#ff790a] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>

                <button className="group px-6 py-3 md:px-8 md:py-4 rounded-full font-medium text-sm tracking-wide text-white border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-300 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-3 h-3 fill-current" />
                  </span>
                  Watch Intro
                </button>
              </motion.div>
            </div>

            {/* RIGHT STATS (desktop only) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: easing.smooth, delay: 1.2 }}
              className="lg:col-span-4 hidden lg:block"
            >
              <div className="space-y-6 text-right">
                <div>
                  <p className="text-4xl font-light text-white">50+</p>
                  <p className="text-sm text-white/40 uppercase tracking-widest">
                    Units Available
                  </p>
                </div>
                <div className="h-px bg-linear-to-l from-white/20 to-transparent" />
                <div>
                  <p className="text-4xl font-light text-white">24/7</p>
                  <p className="text-sm text-white/40 uppercase tracking-widest">
                    Estate Security
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/40">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown className="w-4 h-4 text-white/40" />
        </motion.div>
      </motion.div>

      {/* LOADING */}
      {!isVideoLoaded && (
        <div className="absolute inset-0 z-30 bg-stone-950 flex items-center justify-center">
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-white/40 text-xs sm:text-sm tracking-widest uppercase"
          >
            Loading Experience
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default HeroSectionV2;