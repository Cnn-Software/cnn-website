"use client";

import { motion } from "framer-motion";

const TeamSection = () => {
  return (
    <section className="w-full py-24 bg-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs uppercase tracking-widest text-white/60 mb-4">
            Leadership
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            The Vision Behind the Development
          </h2>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Image Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative w-full rounded-2xl overflow-hidden group"
          >
            <img
              src="/ceo-portrait.png"
              alt="Chief Peter Chukwudi Nwakeze"
             className="w-full max-w-[340px] md:max-w-[380px] lg:max-w-[420px] h-auto rounded-2xl transition-transform duration-500 hover:scale-[1.02]"
            />

            {/* subtle overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          </motion.div>

          {/* Text Block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h3 className="text-2xl md:text-3xl font-semibold mb-6">
              Chief Peter Chukwudi Nwakeze
            </h3>

            <p className="text-white/70 leading-relaxed text-base md:text-lg">
              Chief Peter Chukwudi Nwakeze is a visionary African entrepreneur
              driving modern urban development and luxury living. He is the
              Founder and Chairman of CNN Urban Developers Limited, the company
              behind CNN Urban Villa Estate — a smart, secure, and sustainable
              residential community designed for comfort, sophistication, and
              long-term value.
              <br /><br />
              He is also the Founder and Chairman of Grand Pela Hotels & Suites,
              a premium hospitality brand known for elegance, comfort, and
              world-class service delivery.
              <br /><br />
              Anchored on excellence, integrity, and generational impact, Chief
              Nwakeze continues to build communities, create opportunities, and
              shape a lasting legacy.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default TeamSection;