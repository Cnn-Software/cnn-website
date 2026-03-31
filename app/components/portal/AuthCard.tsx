import { motion } from "framer-motion";
import { ChevronRight, Lock } from "lucide-react";
import Link from "next/link";
import InputField from "../ui/InputField";

const AuthCard = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
        scale: 0.95,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.8,
        delay: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative"
    >
      <div
        className="absolute -inset-4 rounded-3xl blur-[60px] pointer-events-none"
        style={{
          backgroundColor: "rgba(255, 121, 10, 0.06)",
        }}
      />

      <div
        className="relative rounded-2xl border p-8 lg:p-10"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.03)",
          borderColor: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Card Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3
              className="text-2xl font-bold tracking-tight"
              style={{
                color: "#f0f0f0",
              }}
            >
              Resident Portal
            </h3>
            <p
              className="text-sm mt-1"
              style={{
                color: "#666666",
              }}
            >
              Sign in to your estate dashboard
            </p>
          </div>
          <div
            className="px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-widest"
            style={{
              backgroundColor: "rgba(255, 121, 10, 0.15)",
              color: "#ff790a",
            }}
          >
            Beta
          </div>
        </div>

        {/* Form */}
        <div className="space-y-5 mb-8 ">
          <InputField
            id="email"
            label="Email Address"
            placeholder="resident@cnnurbanvilla.com"
            labelClassName="text-white/20"
            inputClassName="h-12 rounded-xl border bg-transparent text-sm placeholder:text-white/20"
            style={{
              borderColor: "rgba(255, 255, 255, 0.1)",
              color: "#f0f0f0",
            }}
          />

          <InputField
            id="password"
            label="Password"
            placeholder="••••••••••"
            labelClassName="text-white/20"
            inputClassName="h-12 rounded-xl border bg-transparent text-sm placeholder:text-white/20"
            style={{
              borderColor: "rgba(255, 255, 255, 0.1)",
              color: "#f0f0f0",
            }}
          />
        </div>

        {/* Sign In Button (disabled) */}
        <button
          disabled
          className="w-full h-12 rounded-xl text-sm flex items-center justify-center font-medium tracking-wide uppercase transition-all duration-300 cursor-not-allowed"
          style={{
            backgroundColor: "rgba(255, 121, 10, 0.2)",
            color: "#ff790a",
            opacity: 0.7,
          }}
        >
          <Lock className="w-4 h-4 mr-2" />
          Sign In — Coming Soon
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div
            className="flex-1 h-[1px]"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.06)",
            }}
          />
          <span
            className="font-mono text-[10px] uppercase tracking-widest"
            style={{
              color: "#444444",
            }}
          >
            or
          </span>
          <div
            className="flex-1 h-px"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.06)",
            }}
          />
        </div>

        {/* Waitlist */}
        <button
          type="button"
          className="w-full h-12 rounded-xl text-sm flex items-center justify-center font-medium tracking-wide uppercase border transition-all duration-300 hover:border-[#ff790a]/40"
          style={{
            backgroundColor: "transparent",
            borderColor: "rgba(255, 255, 255, 0.1)",
            color: "#aaaaaa",
          }}
        >
          <Link href="/contact" className="flex items-center">
            Request Early Access
            <ChevronRight className="w-4 h-4 ml-2" />
          </Link>
        </button>

        <p className="text-center mt-6 text-xs text-[#444444]">
          Launching exclusively for CNN Urban Villa residents
        </p>
      </div>
    </motion.div>
  );
};

export default AuthCard;
