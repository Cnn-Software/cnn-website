import { fadeIn, staggerContainer } from '@/app/constants'
import {motion} from 'framer-motion'

const TeamSection = () => {
  return (
          <section className="py-24 lg:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                }}
                variants={fadeIn}
                className="mb-16"
              >
                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">
                  Our People
                </h2>
                <p
                  className="text-lg max-w-2xl"
                  style={{
                    color: "#888888",
                  }}
                >
                  The leadership team driving our vision forward.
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
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
              >
                {[
                  {
                    name: "Chukwuemeka Nwosu",
                    role: "Founder & CEO",
                    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800",
                  },
                  {
                    name: "Adaeze Obi",
                    role: "Head of Operations",
                    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
                  },
                  {
                    name: "Ikenna Eze",
                    role: "Director of Development",
                    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800",
                  },
                  {
                    name: "Ngozi Okafor",
                    role: "Legal & Compliance Lead",
                    img: "https://images.unsplash.com/photo-1531123897727-8f129e1bfa8ea?w=800",
                  },
                ].map((member, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeIn}
                    className="group cursor-pointer"
                  >
                    <div className="aspect-3/4 rounded-xl overflow-hidden mb-6 relative">
                      <img
                        src={member.img}
                        alt={member.name}
                        className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                      />
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 border-2 border-[#ff790a] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
                      <div className="absolute inset-0 bg-linear-to-t from-[#141414]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <span
                          className="text-sm font-medium"
                          style={{
                            color: "#ff790a",
                          }}
                        >
                          Connect on LinkedIn &rarr;
                        </span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight mb-1">
                      {member.name}
                    </h3>
                    <div
                      className="font-mono text-xs uppercase tracking-widest"
                      style={{
                        color: "#888888",
                      }}
                    >
                      {member.role}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
  )
}

export default TeamSection
