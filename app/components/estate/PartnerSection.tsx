import { motion } from "framer-motion";

const partners = [
  { id: 1, name: "Partner One", src: "/partner-img1.png" },
  { id: 2, name: "Partner Two", src: "/partner-img2.png" },
  { id: 3, name: "Partner Three", src: "/partner-img3.png" },
];

const PartnersSection = () => {
  return (
    <section className="py-20 md:py-28 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Our Trusted Partners
          </h2>
          <p className="text-muted-foreground mt-2 text-sm md:text-lg max-w-xl mx-auto">
            We collaborate with verified industry leaders to ensure quality delivery.
          </p>
        </div>

        {/* Grid instead of flex (fixes mobile spacing issue) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 md:gap-12 place-items-center">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.id}
              className="w-full max-w-40 h-20 md:h-24 bg-muted/60 rounded-xl md:rounded-2xl flex items-center justify-center overflow-hidden"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
                type: "spring",
                stiffness: 120,
                damping: 14,
              }}
              whileHover={{ scale: 1.03 }}
            >
              <img
                src={partner.src}
                alt={partner.name}
                className="max-h-10 md:max-h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PartnersSection;