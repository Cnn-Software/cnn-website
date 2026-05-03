import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";

const MasterPlan = () => {
  return (
    <section className="py-20 md:py-24 lg:py-32 bg-background border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start lg:items-center">

          {/* IMAGE FIRST ON MOBILE */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="lg:col-span-8 lg:order-first relative order-first"
          >
            <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] bg-muted overflow-hidden border border-border p-2">
              <img
                src="/banner-3.png"
                alt="Estate Layout Plan"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* overlay elements (scaled down for mobile) */}
            <div className="absolute top-4 left-4 sm:top-8 sm:left-8 w-16 sm:w-24 h-16 sm:h-24 border border-foreground/20 mix-blend-difference" />
            <div className="absolute bottom-6 right-6 sm:bottom-12 sm:right-12 w-28 sm:w-48 h-20 sm:h-32 border border-foreground/20 mix-blend-difference" />
          </motion.div>

          {/* TEXT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="lg:col-span-4 lg:order-last order-last"
          >
            <div className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-4 sm:mb-6">
              The Masterplan
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter mb-6 sm:mb-8 leading-tight">
              Designed for Order.
              <br />
              Built for Generations.
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-10 sm:mb-12">
              The estate layout maximizes privacy, optimizes traffic flow, and
              ensures equitable access to all amenities. Every plot is
              perfectly proportioned and clearly demarcated.
            </p>

            {/* STATS */}
            <div className="space-y-5 sm:space-y-6 border-t border-dashed border-[#ff790a] pt-6 sm:pt-8">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-4">
                <span className="text-muted-foreground text-sm sm:text-base">
                  Plot Sizes
                </span>
                <span className="font-mono font-medium text-sm sm:text-base">
                  500sqm, 750sqm & 1000sqm
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-4">
                <span className="text-muted-foreground text-sm sm:text-base">
                  Road Coverage
                </span>
                <span className="font-mono font-medium text-sm sm:text-base">
                  25% of Total Area
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-4">
                <span className="text-muted-foreground text-sm sm:text-base">
                  Green Spaces
                </span>
                <span className="font-mono font-medium text-sm sm:text-base">
                  15% Dedicated
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-muted-foreground text-sm sm:text-base">
                  Title
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-mono font-medium text-sm sm:text-base">
                    Registered Survey
                  </span>
                  <span className="font-mono font-medium text-sm sm:text-base">
                    Deed of Subdivision
                  </span>
                  <span className="font-mono font-medium text-sm sm:text-base">
                    C of O (In view)
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default MasterPlan;