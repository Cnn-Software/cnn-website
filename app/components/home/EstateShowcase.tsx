
import { motion } from 'framer-motion'
import {
  Trees,
  Shield,
  Zap,
  Droplet,
  Wifi,
  Car,
  ArrowUpRight,
} from 'lucide-react'
import Link from 'next/link'
const standards = [
  {
    icon: Shield,
    name: '24/7 Security',
    desc: 'Manned gatehouse and CCTV throughout',
  },
  {
    icon: Zap,
    name: 'Power Infrastructure',
    desc: 'Dedicated transformer and power infrastructure for stable electricity supply',
  },
  {
    icon: Droplet,
    name: 'Water Supply',
    desc: 'Steady water for everyday living. Reliable and accessible.',
  },
  {
    icon: Trees,
    name: 'Green Spaces',
    desc: 'Walk, relax, and enjoy greenery right outside your door',
  },
  {
    icon: Car,
    name: 'Tarred Access Roads',
    desc: 'Smooth road network with standard drainage systems',
  },
  {
    icon: Wifi,
    name: 'Estate Wide WiFi',
    desc: 'Work, stream and stay connected without delays',
  },
]
export function EstateShowcase() {
  return (
    <section  className="py-20 md:pb-32 pt-10 px-4 md:px-6 bg-canvas">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start mb-16 md:mb-20">
          <div>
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
              What we build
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
              Estates designed with you in mind.
            </motion.h2>
          </div>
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
            className="lg:pt-16"
          >
            <p className="text-base md:text-lg text-ink-mid leading-relaxed mb-6">
              We develop fully-serviced residential estates across South-East
              Nigeria — engineered for modern living, designed for long-term
              value, and delivered with documentation that holds up.
            </p>
            <p className="text-base text-ink-mid leading-relaxed">
              From master planning to last-mile infrastructure, we own the full
              process. Every estate we build is held to the same standard.
            </p>
          </motion.div>
        </div>

        {/* Capability stat strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-20 py-8 md:py-10 border-y border-black/5">
          {[
            {
              num: 'Master',
              label: 'Planning',
            },
            {
              num: 'Civil',
              label: 'Engineering',
            },
            {
              num: 'Legal',
              label: 'Documentation',
            },
            {
              num: 'After',
              label: 'Sales support',
            },
          ].map((s) => (
            <motion.div
              key={s.label}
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
              className="text-center"
            >
              <p className="text-2xl md:text-3xl font-display font-semibold text-ink tracking-tight">
                {s.num}
              </p>
              <p className="text-xs md:text-sm text-ink-mid mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Standards in every estate */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
            <motion.h3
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
              className="text-2xl md:text-3xl font-display font-semibold text-ink"
            >
              Our standard, in every estate.
            </motion.h3>
            <Link
              href="/estate"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-primary transition-colors self-start md:self-end"
            >
              View our active estate
              <ArrowUpRight
                size={16}
                className="group-hover:rotate-45 transition-transform duration-300"
              />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {standards.map((a, i) => (
              <motion.div
                key={a.name}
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
                  delay: (i % 3) * 0.08,
                }}
                className="bg-white border border-black/5 rounded-xl p-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-lg bg-[#ff780a15] flex items-center justify-center mb-5">
                  <a.icon size={20} className="text-[#ff790a]" />
                </div>
                <h4 className="text-base font-display font-semibold text-ink mb-1.5">
                  {a.name}
                </h4>
                <p className="text-sm text-ink-mid leading-relaxed">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
