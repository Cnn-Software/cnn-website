import { ESTATE_FEATURES, fadeIn, staggerContainer } from "@/app/constants";

import { motion } from "framer-motion";

const EstateFeatures = () => {
  return (
    <section
      id="features"
      className="py-24 lg:py-32 bg-muted/5 border-b border-border"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
            Uncompromising Infrastructure
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl">
            We are building a self-sustaining ecosystem. Every amenity has been
            thoughtfully integrated to ensure a seamless, secure, and modern
            living experience.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: "-50px",
          }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
        >
          {ESTATE_FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div key={i} variants={fadeIn} className="flex flex-col">
                <div className="mb-6 p-4 border rounded-[8px] border-border w-fit bg-background">
                  <Icon className="w-6 h-6 text-foreground" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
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
