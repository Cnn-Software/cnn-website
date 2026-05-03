"use client";

import { ESTATE_FEATURES, fadeIn, staggerContainer } from "@/app/constants";
import { motion } from "framer-motion";

const EstateFeatures = () => {
  return (
    <section
      id="features"
      className="py-20 md:py-24 lg:py-32 bg-muted/5 border-b border-border"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="mb-12 md:mb-16 lg:mb-24 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter mb-4 md:mb-6 leading-tight">
            Uncompromising Infrastructure
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            We are building a self-sustaining ecosystem. Every amenity has been
            thoughtfully integrated to ensure a seamless, secure, and modern
            living experience.
          </p>
        </div>

        {/* GRID */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-10 md:gap-y-12"
        >
          {ESTATE_FEATURES.map((feature, i) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={i}
                variants={fadeIn}
                className="flex flex-col group"
              >
                {/* ICON */}
                <div className="mb-4 md:mb-6 p-3 md:p-4 border border-border bg-background w-fit transition-colors duration-300 group-hover:border-[#ff790a]/40">
                  <Icon
                    className="w-5 h-5 md:w-6 md:h-6 text-foreground"
                    strokeWidth={1.5}
                  />
                </div>

                {/* TITLE */}
                <h3 className="text-lg md:text-xl font-semibold tracking-tight mb-2 md:mb-3">
                  {feature.title}
                </h3>

                {/* DESC */}
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default EstateFeatures;