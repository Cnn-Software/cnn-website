"use client";

import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";
import Image from "next/image";

const AboutTheDevelopers = () => {
  return (
    <section id="developer" className="py-20 md:py-24 lg:py-32 bg-stone-50">
      <div className="container mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start lg:items-center">
          
          {/* LEFT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="lg:col-span-5"
          >
            <div className="font-mono text-[10px] md:text-xs uppercase tracking-[0.25em] text-stone-500 mb-5 md:mb-6">
              The Developer
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-stone-950 mb-6 md:mb-8 leading-[1.1]">
              CNN
              <span className="block font-medium mt-1 md:mt-2">
                Developers
              </span>
            </h2>

            <p className="text-base md:text-lg text-stone-600 leading-relaxed mb-4 font-light">
              We are a premier real estate development firm committed to
              transforming the Nigerian landscape through structured, secure,
              and sustainable estate projects.
            </p>

            <p className="text-base md:text-lg text-stone-600 leading-relaxed mb-10 md:mb-12 font-light">
              With years of experience navigating land acquisition and
              infrastructure development, we deliver not just plots, but peace
              of mind.
            </p>

            {/* STATS */}
            <div className="grid grid-cols-2 gap-6 md:gap-8 border-t border-stone-200 pt-6 md:pt-8 mb-10 md:mb-12">
              {[
                ["GRA", "Prime Location"],
                ["24/7", "Gated Security"],
                ["100%", "Dry Land"],
                ["Planned", "Road Network"],
              ].map(([value, label]) => (
                <div key={label}>
                  <div className="font-mono text-2xl md:text-4xl font-light tracking-tighter text-stone-950 mb-1 md:mb-2">
                    {value}
                  </div>
                  <div className="text-[9px] md:text-[10px] font-medium uppercase tracking-[0.2em] text-stone-500">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* STAMP */}
            <div className="flex items-center justify-between border-t border-stone-200 pt-5 md:pt-6">
              <div className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">
                Est. 2018
              </div>

              <div className="relative group">
                <Image
                  src="/developers-logo.png"
                  alt="CNN Developers Certified"
                  width={120}
                  height={60}
                  className="h-12 md:h-14 w-auto object-contain"
                />

                {/* desktop-only decoration (prevents clutter on mobile) */}
                <div className="hidden md:block absolute -inset-2 border border-stone-300/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110 group-hover:scale-100" />
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="lg:col-span-7"
          >
            <div className="relative aspect-4/3 bg-stone-200 overflow-hidden group">
              <Image
                src="/cnn-developers.png"
                alt="CNN Developers construction site"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>

            <div className="mt-3 md:mt-4 flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-0">
              <p className="text-xs md:text-sm text-stone-500 italic">
                Site development at CNN Urban Villa
              </p>
              <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">
                Fig 02
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutTheDevelopers;