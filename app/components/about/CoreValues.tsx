import { fadeIn, staggerContainer } from '@/app/constants'
import {motion} from 'framer-motion'
import { Award, Eye, Shield, Users } from 'lucide-react'

const CoreValues = () => {
  return (
          <section
        className="py-24 lg:py-32"
        style={{
          backgroundColor: "#1a1a1a",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
              Core Values
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto"
              style={{
                color: "#888888",
              }}
            >
              The principles that guide every acquisition, development, and
              client interaction.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: "-50px",
            }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: Shield,
                title: "Integrity",
                desc: "We deliver exactly what we promise. Verified titles, secure transactions, and honest communication.",
              },
              {
                icon: Eye,
                title: "Transparency",
                desc: "No hidden fees or ambiguous terms. Our processes are clear from the first inquiry to final allocation.",
              },
              {
                icon: Award,
                title: "Excellence",
                desc: "From drainage systems to perimeter walls, we build to standards that endure for generations.",
              },
              {
                icon: Users,
                title: "Community",
                desc: "We design estates that foster connection, security, and a high quality of life for all residents.",
              },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                variants={fadeIn}
                className="p-8 rounded-xl border border-white/10 transition-all duration-300 hover:-translate-y-1 group"
                style={{
                  backgroundColor: "#141414",
                }}
              >
                <div
                  className="mb-6 p-3 rounded-lg inline-block transition-colors duration-300"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                  }}
                >
                  <value.icon className="w-6 h-6 transition-colors duration-300 group-hover:text-[#ff790a]" />
                </div>
                <h3 className="text-xl font-bold tracking-tight mb-3">
                  {value.title}
                </h3>
                <p
                  className="leading-relaxed text-sm"
                  style={{
                    color: "#888888",
                  }}
                >
                  {value.desc}
                </p>
                {/* Hover border effect */}
                <div className="absolute inset-0 rounded-xl border border-[#ff790a] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
  )
}

export default CoreValues
