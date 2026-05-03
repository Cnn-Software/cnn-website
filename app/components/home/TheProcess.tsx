import React from 'react'
import { motion } from 'framer-motion'
const steps = [
  {
    num: '01',
    title: 'Master planning',
    desc: 'Site selection, surveying, and architectural planning. Every estate begins with a deliberate, long-term blueprint.',
  },
  {
    num: '02',
    title: 'Legal & documentation',
    desc: 'We secure clean titles before development begins. Independent counsel reviews every document we issue.',
  },
  {
    num: '03',
    title: 'Build & service',
    desc: 'Civil works, road networks, drainage, power and water — delivered to spec, on schedule, by certified engineers.',
  },
  {
    num: '04',
    title: 'Handover & support',
    desc: 'Plots are released to owners with complete documentation, plus ongoing community management and after-sales support.',
  },
]
export function TheProcess() {
  return (
    <section id="process" className="py-20 md:py-32 px-4 md:px-6 bg-canvas">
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
           How we build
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
            From blueprint to neighbourhood.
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
            A four-stage development process — refined over years, applied to
            every estate we build.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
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
                margin: '-50px',
              }}
              transition={{
                duration: 0.4,
                delay: i * 0.08,
              }}
              className="bg-white border border-black/5 rounded-xl p-6 md:p-7 relative hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300"
            >
              <p className="text-sm font-display font-semibold text-[#ff790a] mb-6">
                {s.num}
              </p>
              <h3 className="text-lg md:text-xl font-display font-semibold text-ink mb-2.5 leading-tight">
                {s.title}
              </h3>
              <p className="text-sm text-ink-mid leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
