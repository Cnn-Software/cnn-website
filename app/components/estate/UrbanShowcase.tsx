import { fadeIn, staggerContainer } from "@/app/constants";
import { motion } from "framer-motion";

const UrbanShowcase = () => {
  const points = [
    {
      title: "Security First",
      desc: "24/7 surveillance, gated access, perimeter control.",
    },
    {
      title: "Strategic Planning",
      desc: "Engineered layout for drainage, traffic, and flow.",
    },
    {
      title: "Investment Value",
      desc: "Located in a GR A with strong appreciation potential.",
    },
    {
      title: "Developer Credibility",
      desc: "Backed by proven delivery track record.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-muted/5 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center max-w-3xl mx-auto mb-14 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-5">
            Why CNN Urban Villa <span className="text-[#ff790a]">?</span>
          </h2>
          <p className="text-base md:text-xl text-muted-foreground">
            Structured land. Real security. Long-term value.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 max-w-5xl mx-auto"
        >
          {points.map((p, idx) => (
            <motion.div key={idx} variants={fadeIn} className="flex gap-4 md:gap-6">
              <div className="text-3xl md:text-4xl font-light text-muted-foreground/30">
                0{idx + 1}
              </div>

              <div>
                <h3 className="text-lg md:text-2xl font-bold mb-2">
                  {p.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default UrbanShowcase;