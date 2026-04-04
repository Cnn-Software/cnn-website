import { motion } from "framer-motion";

const partners = [
  { id: 1, name: "Partner One", src: "/partner-img1.png" },
  { id: 2, name: "Partner Two", src: "/partner-img2.png" },
  { id: 3, name: "Partner Three", src: "/partner-img3.png" },
];

const PartnersSection = () => {
  return (
    <section className="py-32 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Our Trusted Partners
          </h2>
          <p className="text-muted-foreground mt-2 text-base sm:text-lg">
            We work with industry leaders to deliver the best experience.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-16 sm:gap-28">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.id}
              className="flex items-center justify-center w-40 h-24 bg-muted rounded-2xl  overflow-hidden cursor-pointer"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, type: "spring", stiffness: 120, damping: 12 }}
            >
              <img
                src={partner.src}
                alt={partner.name}
                className="max-h-full max-w-full object-contain   transition-all duration-500 ease-in-out"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;