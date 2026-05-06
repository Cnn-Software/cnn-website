import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";
import CustomPillButton from "../ui/CustomPillButton";

const TakeAction = () => {
  return (
    <section className="relative py-28 lg:py-40 bg-[#141414] overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-linear-to-br from-[#ff790a]/10 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="font-mono text-xs uppercase tracking-widest text-[#ff790a] mb-6">
            Take Action
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight text-white"
          >
            Secure Your Plot.
          </motion.h2>

          <p className="text-[#ff790a] text-sm tracking-wide font-medium mb-4">
            Limited plots available
          </p>

          <p className="text-base sm:text-lg text-white/60 mb-10 max-w-xl mx-auto leading-relaxed">
            CNN Urban Villa offers a rare opportunity to own property in a
            meticulously planned, low-density estate. Secure your position
            before the next pricing phase.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
           <CustomPillButton
    href="/contact"
    text="Book Inspection"
    className="
      h-11 sm:h-12 
      px-6 sm:px-7 
      text-xs sm:text-sm 
      font-medium 
      tracking-wide 
      uppercase 
      rounded-md 
      bg-[#ff790a] 
      text-white 
      hover:opacity-90 
      transition
    "
  />

  <CustomPillButton
    href="/contact"
    text="Speak to Realtor"
    className="
      h-11 sm:h-12 
      px-6 sm:px-7 
      text-xs sm:text-sm 
      font-medium 
      tracking-wide 
      uppercase 
      rounded-md 
      border border-white/30 
      text-white 
      hover:bg-white 
      hover:text-black 
      transition
    "
  />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TakeAction;
