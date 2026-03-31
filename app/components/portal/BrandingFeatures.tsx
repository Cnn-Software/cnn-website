import { fadeIn, staggerContainer } from "@/app/constants";
import { motion } from "framer-motion";
import { CreditCard, Shield, Sparkles, TrendingUp, Users } from "lucide-react";

const BrandingFeatures = () => {
  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
      <motion.div
        variants={fadeIn}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8"
        style={{
          borderColor: "rgba(255, 121, 10, 0.3)",
          backgroundColor: "rgba(255, 121, 10, 0.05)",
        }}
      >
        <Sparkles
          className="w-4 h-4"
          style={{
            color: "#ff790a",
          }}
        />
        <span
          className="font-mono text-xs uppercase tracking-widest"
          style={{
            color: "#ff790a",
          }}
        >
          Coming Soon
        </span>
      </motion.div>

      <motion.h1
        variants={fadeIn}
        className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6 leading-[1.05]"
        style={{
          color: "#f0f0f0",
        }}
      >
        A New Standard of Living is Coming.
      </motion.h1>

      <motion.p
        variants={fadeIn}
        className="text-lg md:text-xl leading-relaxed mb-12 max-w-lg"
        style={{
          color: "#777777",
        }}
      >
        The CNN Urban Villa Resident Portal — your gateway to smart estate
        management, real-time investment tracking, and seamless community
        living.
      </motion.p>

      {/* Feature Highlights */}
      <motion.div variants={staggerContainer} className="space-y-4">
        {[
          {
            icon: TrendingUp,
            text: "Track your property investments in real time",
          },
          {
            icon: CreditCard,
            text: "Manage payments and installments seamlessly",
          },
          {
            icon: Users,
            text: "Stay connected to your estate community",
          },
          {
            icon: Shield,
            text: "Access security and gate control remotely",
          },
        ].map((feature, i) => (
          <motion.div
            key={i}
            variants={fadeIn}
            className="flex items-center gap-4 py-3 px-4 rounded-xl border transition-all duration-300 group cursor-default"
            style={{
              borderColor: "rgba(255, 255, 255, 0.06)",
              backgroundColor: "rgba(255, 255, 255, 0.02)",
            }}
          >
            <div
              className="p-2 rounded-lg transition-colors duration-300"
              style={{
                backgroundColor: "rgba(255, 121, 10, 0.1)",
              }}
            >
              <feature.icon
                className="w-4 h-4 transition-colors duration-300"
                style={{
                  color: "#ff790a",
                }}
              />
            </div>
            <span
              className="text-sm font-medium"
              style={{
                color: "#aaaaaa",
              }}
            >
              {feature.text}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default BrandingFeatures;
