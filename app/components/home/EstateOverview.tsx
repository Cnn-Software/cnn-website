import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const cards = [
  { id: 1, src: "/showcase1.png", alt: "Estate architectural vision" },
  { id: 2, src: "/showcase2.png", alt: "Estate alternate view" },
  { id: 3, src: "/showcase3.png", alt: "Estate alternate view 2" },
];

const EstateOverview = () => {
  const motionProps = {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: true, margin: "-100px" },
    variants: fadeIn,
  };

  const [cardOrder, setCardOrder] = useState(cards);

  // Auto-shuffle every 2.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCardOrder((prev) => [...prev.slice(1), prev[0]]);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="estate"
      className="py-20 lg:py-32 bg-background overflow-x-hidden relative z-20 "
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left text block */}
          <motion.div {...motionProps} className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4 sm:mb-6">
              The Vision
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter mb-6 sm:mb-8 leading-tight">
              An Address of Distinction.
            </h2>
            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                CNN Urban Villa is more than a collection of plots; it is meticulously planned
                for those who demand order, security, and long-term value.
              </p>
              <p>
                Whether you are a diaspora Nigerian securing a legacy back home, a professional
                building your first residence, or an investor seeking highly appreciable assets,
                CNN Urban Villa provides the perfect foundation.
              </p>
            </div>
          </motion.div>

          {/* Right fanned deck */}
          <motion.div {...motionProps} className="  lg:col-span-6 flex justify-start relative mt-12 lg:mt-0">
            <div className="relative w-full max-w-65 sm:max-w-sm md:max-w-md aspect-4/5 cursor-pointer  lg:mx-0">
              {cardOrder.map((card, index) => {
                // Adjust spread and rotation
                const offsetX = (index - cardOrder.length + 1) * 20; // smaller offsets for mobile
                const rotate = (index - cardOrder.length + 1) * 5;
                const zIndex = 100 - index;

                return (
                  <motion.div
                    key={card.id}
                    style={{ zIndex }}
                    className="absolute top-0 left-1/2 w-full h-full rounded-2xl shadow-2xl   bg-muted overflow-hidden"
                    animate={{ x: offsetX, rotate }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 120, damping: 12 }}
                  >
                    <img
                      src={card.src}
                      alt={card.alt}
                      className="w-full h-full object-cover object-center  transition-filter duration-700 ease-in-out"
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EstateOverview;