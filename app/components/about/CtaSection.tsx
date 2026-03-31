import { fadeIn } from '@/app/constants'
import {motion} from 'framer-motion'
import CustomPillButton from '../ui/CustomPillButton'

const CtaSection = () => {
  return (
         <section
        className="py-32 lg:py-48 relative overflow-hidden"
        style={{
          backgroundColor: "#1a1a1a",
        }}
      >
        {/* Subtle background glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full blur-[150px] pointer-events-none"
          style={{
            backgroundColor: "rgba(255, 121, 10, 0.03)",
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            variants={fadeIn}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 leading-tight">
              Start Your Investment Journey
            </h2>
            <p
              className="text-xl mb-12"
              style={{
                color: "#888888",
              }}
            >
              Secure your plot in CNN Urban Villa today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <CustomPillButton
                href="/contact"
                text="Book a Site Inspection"
                className="rounded-none h-14 px-10 text-sm bg-white/10 font-medium tracking-wide uppercase transition-all duration-300"
              />

              <CustomPillButton
                text="Speak to an Advisor"
                href="/contact"
                className="rounded-none border-white/20 bg-white/10 h-14 px-10 text-sm font-medium tracking-wide uppercase transition-all duration-300"
              />
            </div>
          </motion.div>
        </div>
      </section>
  )
}

export default CtaSection
