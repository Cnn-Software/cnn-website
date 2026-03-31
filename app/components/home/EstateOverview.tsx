
import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";

const EstateOverview = () => {
  return (
    <section
      id="estate"
      className="py-24 lg:py-32 bg-background relative z-20 border-b border-border"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: "-100px",
            }}
            variants={fadeIn}
            className="lg:col-span-5 lg:sticky lg:top-32"
          >
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
              The Vision
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8 leading-tight">
              An Address of Distinction.
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                CNN Urban Villa is more than a collection of plots; it is a
                meticulously planned community designed for those who demand
                order, security, and long-term value. Situated in the
                prestigious Government Reserved Area (GRA) of Awka, it
                represents the pinnacle of modern estate development in Anambra
                State.
              </p>
              <p>
                Whether you are a diaspora Nigerian securing a legacy back home,
                a professional building your first residence, or an investor
                seeking highly appreciable assets, CNN Urban Villa provides the
                perfect foundation. Every detail, from the drainage networks to
                the perimeter fencing, has been engineered for peace of mind.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeIn}
            viewport={{
              once: true,
              margin: "-100px",
            }}
            className="lg:col-span-7"
          >
            <div className="aspect-4/5 bg-muted overflow-hidden">
              <img
                src="/model-1.png"
                alt="Estate architectural vision"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EstateOverview;
