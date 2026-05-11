import { fadeIn, staggerContainer } from "@/app/constants";
import { motion } from "framer-motion";
import { FileCheck, MapPin, Ruler } from "lucide-react";

const Credibility = () => {
  return (
    <section className="py-24 lg:py-32 border-t bg-[#141414] border-white/5 relative">
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #ff790a 50%, transparent 100%)",
          opacity: 0.5,
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-0 max-w-4xl mx-auto"
        >
          {/* Plot Sizes */}
          <motion.div
            variants={fadeIn}
            className="flex flex-col items-center justify-center py-12 md:py-16 px-6 md:border-r border-white/5"
          >
            <div className="flex flex-col items-center gap-5">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#ff790a]/10 text-[#ff790a]">
                <Ruler size={22} />
              </div>

              <div className="text-center">
                <p className="text-[#888888] text-xs uppercase tracking-[0.2em] font-medium mb-3">
                  Available Plot Sizes
                </p>
                <p className="font-mono text-2xl sm:text-3xl text-white font-medium tracking-tight">
                  500<span className="text-[#ff790a]">sqm</span>
                  <span className="text-white/20 mx-3">·</span>
                  750<span className="text-[#ff790a]">sqm</span>
                  <span className="text-white/20 mx-3">·</span>
                  1000<span className="text-[#ff790a]">sqm</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Title / Documents */}
          <motion.div
            variants={fadeIn}
            className="flex flex-col items-center justify-center py-12 md:py-16 px-6"
          >
            <div className="flex flex-col items-center gap-5">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#ff790a]/10 text-[#ff790a]">
                <FileCheck size={22} />
              </div>

              <div className="text-center">
                <p className="text-[#888888] text-xs uppercase tracking-[0.2em] font-medium mb-4">
                  Land Title & Documentation
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    "Registered Survey",
                    "Deed of Subdivision",
                    "C of O (In view)",
                  ].map((doc) => (
                    <div
                      key={doc}
                      className="flex items-center gap-2 justify-center"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#ff790a]" />
                      <span className="font-mono text-sm sm:text-base text-white/90 font-medium">
                        {doc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Credibility;