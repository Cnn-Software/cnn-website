import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";
import InputField from "../ui/InputField";

const PortalCta = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
      }}
      variants={fadeIn}
      className="mt-32 lg:mt-48 text-center"
    >
      <div
        className="rounded-2xl border py-16 lg:py-24 px-8 relative overflow-hidden"
        style={{
          borderColor: "rgba(255, 255, 255, 0.06)",
          backgroundColor: "rgba(255, 255, 255, 0.02)",
        }}
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, #ff790a, transparent)",
            opacity: 0.4,
          }}
        />

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2
            className="text-3xl md:text-5xl font-bold tracking-tighter mb-6"
            style={{
              color: "#f0f0f0",
            }}
          >
            Be the First to Experience It
          </h2>
          <p
            className="text-lg mb-10"
            style={{
              color: "#666666",
            }}
          >
            Join the waitlist and get priority access when the Resident Portal
            launches exclusively for CNN Urban Villa owners.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            
            <InputField
              id="email"
              type="email"
              style={{
                borderColor: "rgba(255, 255, 255, 0.1)",
                color: "#f0f0f0",
              }}
              placeholder="Enter your email"
              className="h-12 rounded-xl border bg-transparent text-sm flex-1 w-full placeholder:text-white/20"
            />

            <button
              className="h-12 rounded-xl px-8 text-sm font-medium tracking-wide uppercase transition-all duration-300 hover:opacity-90 w-full sm:w-auto shrink-0"
              style={{
                backgroundColor: "#ff790a",
                color: "#0d0d0d",
              }}
            >
              Join Waitlist
            </button>
          </div>

          <p
            className="mt-6 font-mono text-[10px] uppercase tracking-widest"
            style={{
              color: "#444444",
            }}
          >
            Launching Soon for CNN Urban Villa Residents
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default PortalCta;
