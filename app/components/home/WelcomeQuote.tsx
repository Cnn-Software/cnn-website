import { motion } from "framer-motion";

const WelcomeQuote = () => {
  return (
    <section className="relative w-full  overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #ff790a 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-white to-transparent" />

      <div className="relative max-w-5xl mx-auto px-6 py-24 md:py-32">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="flex justify-center mb-6">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                className="text-[#ff790a]/20"
              >
                <path
                  d="M14 24c-3.3 0-6-2.7-6-6s2.7-6 6-6c.6 0 1.2.1 1.7.2C14.9 8.5 11.2 6 7 6v4c2.2 0 4 1.8 4 4v2c0 3.3-2.7 6-6 6v4h9v-4h-4zm20 0c-3.3 0-6-2.7-6-6s2.7-6 6-6c.6 0 1.2.1 1.7.2C34.9 8.5 31.2 6 27 6v4c2.2 0 4 1.8 4 4v2c0 3.3-2.7 6-6 6v4h9v-4h-4z"
                  fill="currentColor"
                />
              </svg>
            </div>

            <h2 className="text-4xl md:text-6xl font-light text-gray-900 leading-tight tracking-tight">
              Ụlọ bụ ebe obi dị ụtọ!
            </h2>

            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#ff790a]/30" />
              <p className="text-lg md:text-xl text-gray-500 font-light italic">
                Home is where the heart is glad.
              </p>
              <span className="h-px w-8 bg-[#ff790a]/30" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.32, 0.72, 0, 1] }}
          className="relative"
        >
          <div className="relative h-[700px] rounded-2xl overflow-hidden bg-cover bg-center shadow-2xl ">
            <img
              src="/quote-section-img.png"
              alt="Couple admiring their new home"
              className=" object-cover"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute -bottom-6 left-6 md:left-10 z-20 bg-white rounded-xl px-6 py-4 shadow-lg border border-gray-100"
          >
            <p className="text-sm font-medium text-gray-900">
              Every home holds a legacy.
            </p>
            <p className="text-xs text-gray-400 mt-1">Begin yours with us.</p>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-white to-transparent" />
    </section>
  );
};

export default WelcomeQuote;
