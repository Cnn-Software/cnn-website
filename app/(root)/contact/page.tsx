"use client";
import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";
import CustomPillButton from "../../components/ui/CustomPillButton";
import InputField from "@/app/components/ui/InputField";

const page = () => {
  return (
    <div className="w-full pt-24 pb-28 bg-[#141414] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="max-w-3xl mb-20"
        >
          <div className="font-mono text-xs uppercase tracking-widest text-[#ff790a] mb-6">
            Contact
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Secure Your Position at
            <br /> CNN Urban Villa.
          </h1>

          <p className="text-base sm:text-lg text-white/60 leading-relaxed max-w-xl">
            Speak directly with our advisory team to explore available plots,
            pricing, and investment opportunities within CNN Urban Villa.
          </p>
        </motion.div>

        {/* Contact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-28">
          {/* Left Column - Info */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="mb-14">
              <h3 className="text-xl font-semibold tracking-tight mb-6">
                Estate Location
              </h3>

              <div className="space-y-6 text-white/70">
                <p>
                  CNN Urban Villa
                  <br />
                  Government Reserved Area (GRA)
                  <br />
                  Awka, Anambra State
                </p>

                <div className="pt-4 border-t border-white/10">
                  <div className="font-mono text-xs uppercase tracking-widest text-white/40 mb-2">
                    Direct Line
                  </div>
                  <a
                    href="tel:+2347071115939"
                    className="text-white hover:text-[#ff790a] transition-colors font-medium"
                  >
                    +234 707 111 5939
                  </a>
                  <a
                    href="tel:+2347073749149"
                    className="text-white hover:text-[#ff790a] block transition-colors font-medium"
                  >
                    +234 707 374 9149
                  </a>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="font-mono text-xs uppercase tracking-widest text-white/40 mb-2">
                    Email
                  </div>
                  <a
                    href="mailto:info@cnndevelopers.com"
                    className="text-white hover:text-[#ff790a] transition-colors font-medium"
                  >
                    info@cnndevelopers.com
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold tracking-tight mb-6">
                Sales & Partnerships
              </h3>
              <div className="space-y-4 text-white/70">
                <p className="text-sm leading-relaxed">
                  For bulk purchases, partnerships, or development inquiries,
                  reach out directly to our sales team.
                </p>

                <a
                  href="mailto:sales@cnndevelopers.com"
                  className="text-white hover:text-[#ff790a] transition-colors font-medium"
                >
                  sales@cnnurban.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 bg-white/[0.03] backdrop-blur-sm p-6 sm:p-8 lg:p-10 border border-white/10 rounded-xl"
          >
            <h3 className="text-2xl font-semibold tracking-tight mb-6">
              Speak with an Advisor
            </h3>

<form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <InputField
      id="firstName"
      label="First Name"
      placeholder="Chinedu"
      className="rounded-xl"
    />
    <InputField
      id="lastName"
      label="Last Name"
      placeholder="Okoli"
      className="rounded-xl"
    />
  </div>

  <InputField
    id="email"
    label="Email Address"
    placeholder="neduokoli@example.com"
    className="rounded-xl"
  />

  <InputField
    id="phone"
    type="tel"
    label="Phone Number"
    placeholder="+234..."
    className="rounded-xl"
  />

  <div>
    <label className="font-mono text-xs uppercase tracking-widest text-white/40 mb-2 block">
      Message
    </label>
    <textarea
      rows={4}
      className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-[#ff790a] focus:bg-white/[0.04] transition-all resize-none"
      placeholder="Tell us what you're interested in..."
    />
  </div>

  <CustomPillButton
    text="Submit Inquiry"
    className="w-full h-14 text-sm font-medium tracking-wide uppercase rounded-xl bg-[#ff790a] text-white hover:opacity-90 transition shadow-[0_8px_30px_rgba(255,121,10,0.15)]"
  />
</form>
          </motion.div>
        </div>

        {/* Location Highlight instead of irrelevant global offices */}
        <section>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-5xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Located in the Heart of Awka GRA
            </h2>

            <p className="text-white/60 max-w-2xl mb-10">
              CNN Urban Villa is strategically positioned within Awka’s most
              prestigious district, offering accessibility, security, and long-
              term value.
            </p>

            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200"
                alt="Estate location"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700"
              />
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default page;