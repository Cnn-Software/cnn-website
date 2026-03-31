import { fadeIn, staggerContainer } from "@/app/constants";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const LocationIntelligence = () => {
  return (
    <section
      id="location"
      className="py-24 lg:py-32 bg-background border-b border-border"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
          }}
          variants={fadeIn}
          className="mb-16 md:mb-24"
        >
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
            Location Intelligence
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
            The Awka Advantage
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            As the capital of Anambra State, Awka is experiencing rapid
            urbanization and massive infrastructure investment. CNN Urban Villa
            places you at the epicenter of this growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: "-50px",
            }}
            variants={staggerContainer}
            className="space-y-8"
          >
            {[
              {
                time: "5 Mins",
                desc: "From Awka City Center & Major Malls",
              },
              {
                time: "10 Mins",
                desc: "From Nnamdi Azikiwe University (UNIZIK)",
              },
              {
                time: "15 Mins",
                desc: "From Anambra State Government House",
              },
              {
                time: "Direct",
                desc: "Access from the Enugu-Onitsha Expressway",
              },
              {
                time: "20 Mins",
                desc: "From Onitsha Commercial Hub",
              },
            ].map((loc, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="flex items-center gap-6 border-b border-border pb-6 last:border-0"
              >
                <div className="w-12 h-12 flex items-center justify-center border  shrink-0">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <div className="font-mono text-lg font-bold tracking-tight mb-1">
                    {loc.time}
                  </div>
                  <div className="text-muted-foreground">{loc.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            variants={fadeIn}
            className="aspect-square lg:aspect-4/5 bg-muted overflow-hidden border border-dashed border-[#ff790a] rounded-sm p-2"
          >
            <img
              src="/awka.png"
              alt="Awka Cityscape"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationIntelligence;
