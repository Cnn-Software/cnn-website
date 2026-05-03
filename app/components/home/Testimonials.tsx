
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
export function Testimonials() {
  return (
    <section id="contact" className="py-20 md:py-32 px-4 md:px-6 bg-canvas">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: '-100px',
          }}
          transition={{
            duration: 0.6,
          }}
          className="relative rounded-[32px] md:rounded-[48px] bg-[#0f0f0f] overflow-hidden p-8 md:p-16 lg:p-20"
        >
          <div className="absolute inset-0 opacity-90">
            <img
              src="https://images.unsplash.com/photo-1542856391-010fb87dcfed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
              alt=""
              className="w-full h-full object-cover opacity-20"
            />
          </div>
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/30 blur-3xl" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white rounded-full px-3 py-1 text-xs font-medium mb-6 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff790a]" />
                Visit CNN Urban Villa
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-white leading-[1.05] tracking-tight text-balance">
                Walk the land before you buy it.
              </h2>
              <p className="text-base md:text-lg text-white/70 mt-6 max-w-xl leading-relaxed">
                Schedule a private inspection at CNN Urban Villa in Awka. Review the
                documentation, see the infrastructure, and ask the questions
                that matter.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3 lg:items-end">
              <Link
                href="/contact"
                className="group w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white px-7 py-4 rounded-full font-medium text-base transition-colors min-h-[52px]"
              >
                Schedule an inspection
                <ArrowUpRight
                  size={18}
                  className="group-hover:rotate-45 transition-transform duration-300"
                />
              </Link>
              <a
                href="tel:+2348012345678"
                className="group w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/15 text-white px-7 py-4 rounded-full font-medium text-base transition-colors border border-white/10 min-h-[52px]"
              >
                Call +234 707 374 9149
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
