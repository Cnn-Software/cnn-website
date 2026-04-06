"use client";

import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";
import Image from "next/image";

const AboutTheDevelopers = () => {
  return (
    <section id="developer" className="py-24 lg:py-32 bg-stone-50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="lg:col-span-5"
          >
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-stone-500 mb-6">
              The Developer
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-stone-950 mb-8 leading-[1.1]">
              CNN
              <span className="block font-medium mt-2">Developers</span>
            </h2>
            
            <p className="text-lg text-stone-600 leading-relaxed mb-6 font-light">
              We are a premier real estate development firm committed to
              transforming the Nigerian landscape through structured, secure,
              and sustainable estate projects.
            </p>
            
            <p className="text-lg text-stone-600 leading-relaxed mb-12 font-light">
              With years of experience navigating the complexities of land
              acquisition and infrastructure development, we deliver not just
              plots, but peace of mind. Our titles are verified, our
              infrastructure is tangible, and our word is our bond.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-8 border-t border-stone-200 pt-8 mb-12">
              <div>
                <div className="font-mono text-3xl lg:text-4xl font-light tracking-tighter text-stone-950 mb-2">
                  GRA
                </div>
                <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-stone-500">
                  Prime Location
                </div>
              </div>

              <div>
                <div className="font-mono text-3xl lg:text-4xl font-light tracking-tighter text-stone-950 mb-2">
                  24/7
                </div>
                <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-stone-500">
                  Gated Security
                </div>
              </div>

              <div>
                <div className="font-mono text-3xl lg:text-4xl font-light tracking-tighter text-stone-950 mb-2">
                  100%
                </div>
                <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-stone-500">
                  Dry Land
                </div>
              </div>

              <div>
                <div className="font-mono text-3xl lg:text-4xl font-light tracking-tighter text-stone-950 mb-2">
                  Planned
                </div>
                <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-stone-500">
                  Road Network
                </div>
              </div>
            </div>

            {/* Logo Stamp - Architectural Seal Style */}
            <div className="flex items-end justify-between border-t border-stone-200 pt-6">
              <div className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">
                Est. 2018
              </div>
              
              <div className="group relative">
                <div >
                  <Image
                    src="/developers-logo.png"
                    alt="CNN Developers Certified"
                    width={120}
                    height={60}
                    className="h-14 w-auto object-contain"
                  />
                </div>
                {/* Decorative stamp circle */}
                <div className="absolute -inset-2 border border-stone-300/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-110 group-hover:scale-100" />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[4/3] bg-stone-200 overflow-hidden group">
              <Image
                src="/cnn-developers.png"
                alt="CNN Developers construction site"
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
              />
           
            </div>
            
            {/* Caption */}
            <div className="mt-4 flex justify-between items-baseline">
              <p className="text-sm text-stone-500 italic">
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