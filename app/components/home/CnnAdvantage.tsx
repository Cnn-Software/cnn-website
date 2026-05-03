import { motion } from "framer-motion";
import { ShieldCheck, FileCheck, Landmark, TrendingUp } from "lucide-react";
export function CnnAdvantage() {
  return (
    <section id="about" className="py-20 md:py-32 px-4 md:px-6 bg-[#f5f1ec]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12 md:mb-16">
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="inline-flex items-center gap-2 bg-[#fff5ec] text-[#ff790a] rounded-md px-3 py-1.5 text-xs font-medium mb-5 border border-[#ff780a33]"
          >
            <span className="w-1.5 h-1.5 rounded-full  bg-[#ff790a] " />
            Why CNN Developers
          </motion.div>
          <motion.h2
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
            }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-ink tracking-tight leading-[1.05]"
          >
            A foundation you can build on.
          </motion.h2>
          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
              delay: 0.1,
            }}
            className="text-base md:text-lg text-ink-mid mt-5 leading-relaxed max-w-2xl"
          >
            We focus on one thing: delivering serviced, fully-titled land that
            holds its value and stands up to scrutiny.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-5">
          {/* Big stats card */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
            }}
            className="md:col-span-3 md:row-span-2 bg-[#0f0f0f] rounded-2xl p-7 md:p-10 text-white relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#ff790a]/20 blur-3xl" />
            <div className="relative">
              <TrendingUp className="text-[#ff790a] mb-6" size={26} />
              <p className="text-sm text-white/60 mb-2">By the numbers</p>
              <h3 className="text-3xl md:text-4xl font-display font-semibold leading-tight mb-10">
                Measured progress, every step.
              </h3>
              <div className="grid grid-cols-2 gap-6 mt-8">
                {[
                  {
                    num: "6",
                    label: "Acres serviced",
                  },
                  {
                    num: "120+",
                    label: "Plots available",
                  },
                  {
                    num: "100%",
                    label: "Titled land",
                  },
                  {
                    num: "24mo",
                    label: "Build timeline",
                  },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-3xl md:text-4xl font-display font-semibold text-[#ff790a] tracking-tight">
                      {s.num}
                    </p>
                    <p className="text-sm text-white/60 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
              delay: 0.1,
            }}
            className="md:col-span-3 bg-white rounded-2xl p-7 md:p-8 border border-black/5"
          >
            <div className="w-11 h-11 rounded-lg bg-[#ff780a15] flex items-center justify-center mb-5">
              <FileCheck className="text-[#ff790a]" size={20} />
            </div>
            <h3 className="text-xl md:text-2xl font-display font-semibold text-ink mb-2">
              Verified Title
            </h3>
            <p className="text-sm md:text-base text-ink-mid leading-relaxed">
              Every plot is sold with a clean Certificate of Occupancy.
              Documentation is reviewed by independent counsel before transfer.
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
              delay: 0.2,
            }}
            className="md:col-span-3 bg-white rounded-2xl p-7 md:p-8 border border-black/5"
          >
            <div className="w-11 h-11 rounded-lg bg-[#ff780a15] flex items-center justify-center mb-5">
              <ShieldCheck className="text-[#ff790a]" size={20} />
            </div>
            <h3 className="text-xl md:text-2xl font-display font-semibold text-ink mb-2">
              Secure Investment
            </h3>
            <p className="text-sm md:text-base text-ink-mid leading-relaxed">
              Land values across Awka and the Anambra corridor have appreciated
              steadily for over a decade. Our plots are positioned to follow
              that trajectory.
            </p>
          </motion.div>
        </div>

        {/* Trust strip */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mt-16 md:mt-20"
        >
          <p className="text-xs uppercase tracking-widest text-ink-soft font-medium text-center mb-8">
            Backed by industry leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            <div className="flex items-center gap-2 text-ink-mid">
              <Landmark size={18} />{" "}
              <span className="text-sm font-medium">Anambra State Govt</span>
            </div>
            <span className="font-display text-lg font-semibold text-ink-mid">
              FirstBank
            </span>
            <span className="font-display text-lg font-semibold text-ink-mid italic">
              PwC
            </span>
            <span className="font-display text-lg tracking-widest text-ink-mid uppercase">
              REDAN
            </span>
            <span className="font-display text-lg font-semibold text-ink-mid">
              Stanbic IBTC
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
