import { fadeIn, staggerContainer } from "@/app/constants";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const LocationIntelligence = () => {
  return (
    <section
      id="location"
      className="py-20 md:py-24 lg:py-32 bg-background border-b border-border"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mb-14 md:mb-24"
        >
          <div className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground mb-4">
            Location Intelligence
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter mb-5 md:mb-6">
            The Awka Advantage
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
            As the capital of Anambra State, Awka is experiencing rapid
            urbanization and massive infrastructure investment. CNN Urban Villa
            places you at the epicenter of this growth.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Location list */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="space-y-6 md:space-y-8"
          >
            {[
              {
                time: "10 Mins",
                desc: "From International Convention Center",
              },
              {
                time: "15 Mins",
                desc: "From Ikenga Mall",
              },
              {
                time: "6 Mins",
                desc: "From Nnamdi Azikiwe Uni.",
              },
              {
                time: "10 Mins",
                desc: "From Stanel World",
              },
              {
                time: "15 Mins",
                desc: "From Government House",
              },
            ].map((loc, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="flex items-start gap-4 md:gap-6 border-b border-border pb-5 md:pb-6 last:border-0"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border shrink-0">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                </div>

                <div>
                  <div className="font-mono text-base md:text-lg font-bold tracking-tight mb-1">
                    {loc.time}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground">
                    {loc.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="aspect-square lg:aspect-4/5 bg-muted overflow-hidden border border-dashed border-[#ff790a] rounded-sm p-1 md:p-2"
          >
            <img
              src="/awka.png"
              alt="Awka Cityscape"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default LocationIntelligence;