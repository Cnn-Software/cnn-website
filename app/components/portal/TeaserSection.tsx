import { fadeIn, floatUp, staggerContainer } from "@/app/constants";
import { motion } from "framer-motion";
import { Bell, CreditCard, LayoutDashboard, MapPin } from "lucide-react";

const TeaserSection = () => {
  return (
    <section className="mt-32 lg:mt-48">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          margin: "-100px",
        }}
        variants={fadeIn}
        className="text-center mb-16"
      >
        <div className="font-mono text-xs uppercase tracking-widest mb-4 text-[#ff790a]">
          What's Inside
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4 text-[#f0f0f0]">
          Your Estate, at Your Fingertips
        </h2>
        <p className="text-lg max-w-2xl mx-auto text-[#666666]">
          A comprehensive digital ecosystem designed for modern estate living.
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
            icon: LayoutDashboard,
            title: "Resident Dashboard",
            desc: "A personalized overview of your property, payments, and community updates.",
            img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
          },
          {
            icon: CreditCard,
            title: "Payment Tracking",
            desc: "Monitor installments, view payment history, and manage your investment schedule.",
            img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
          },
          {
            icon: Bell,
            title: "Smart Notifications",
            desc: "Real-time alerts for estate updates, security events, and community announcements.",
            img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600",
          },
          {
            icon: MapPin,
            title: "Estate Map",
            desc: "Interactive map showing plot allocations, infrastructure, and development progress.",
            img: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=600",
          },
        ].map((feature, i) => (
          <motion.div
            key={i}
            variants={floatUp}
            className="rounded-2xl border overflow-hidden group transition-all duration-500 hover:border-[#ff790a]/30"
            style={{
              borderColor: "rgba(255, 255, 255, 0.06)",
              backgroundColor: "rgba(255, 255, 255, 0.02)",
            }}
          >
            
            <div className="aspect-16/10 overflow-hidden relative">
              <img
                src={feature.img}
                alt={feature.title}
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, #0d0d0d 0%, transparent 60%)",
                }}
              />
              
              <div
                className="absolute top-4 right-4 p-2 rounded-lg"
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.5)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <feature.icon
                  className="w-4 h-4"
                  style={{
                    color: "#ff790a",
                  }}
                />
              </div>
            </div>

            <div className="p-6">
              <h3
                className="text-lg font-bold tracking-tight mb-2"
                style={{
                  color: "#f0f0f0",
                }}
              >
                {feature.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: "#666666",
                }}
              >
                {feature.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TeaserSection;
