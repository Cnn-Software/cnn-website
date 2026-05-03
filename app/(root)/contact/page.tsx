"use client";

import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";
import InputField from "@/app/components/ui/InputField";
import { useState } from "react";

const page = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.message.trim()
    ) return "All fields are required";

    if (!form.email.includes("@")) return "Invalid email address";
    return null;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const sendEmail = async () => {
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      const res = await fetch("/api/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        setError("Failed to send inquiry");
        return;
      }

      setSuccess(true);

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#141414] text-white pt-[92px] sm:pt-[100px] lg:pt-[120px] pb-20 sm:pb-28">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="max-w-3xl mb-14 sm:mb-20 lg:mb-24"
        >
          <div className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#ff790a] mb-4 sm:mb-6">
            Contact
          </div>

<h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 sm:mb-6 leading-tight">
  Step Into Ownership today!
</h1>

          <p className="text-sm sm:text-lg text-white/60 leading-relaxed max-w-xl">
            Speak directly with our advisory team about plots, pricing, and investment opportunities.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 mb-20 sm:mb-28">

          {/* LEFT */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 space-y-10"
          >
            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
                Estate Location
              </h3>

              <div className="space-y-4 text-white/70 text-sm sm:text-base">
                <p>
                  CNN Urban Villa<br />
                  GRA, Awka<br />
                  Anambra State
                </p>

                <div className="pt-4 border-t border-white/10 space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                    Direct Line
                  </div>

                  <a href="tel:+2347071115939" className="block hover:text-[#ff790a]">
                    +234 707 111 5939
                  </a>
                  <a href="tel:+2347073749149" className="block hover:text-[#ff790a]">
                    +234 707 374 9149
                  </a>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                    Email
                  </div>

                  <a href="mailto:info@cnndevelopers.com" className="hover:text-[#ff790a]">
                    info@cnndevelopers.com
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-4">
                Sales & Partnerships
              </h3>
              <p className="text-sm text-white/60 mb-3">
                For bulk purchases or partnerships.
              </p>

              <a href="mailto:sales@cnndevelopers.com" className="hover:text-[#ff790a]">
                sales@cnnurban.com
              </a>
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 bg-white/[0.03] p-4 sm:p-6 lg:p-10 border border-white/10 rounded-xl"
          >
            <h3 className="text-xl sm:text-2xl font-semibold mb-6">
              Speak with a Realtor
            </h3>

            <form
              className="space-y-5 sm:space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                sendEmail();
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <InputField id="firstName" label="First Name" value={form.firstName} onChange={handleChange} />
                <InputField id="lastName" label="Last Name" value={form.lastName} onChange={handleChange} />
                <InputField id="email" label="Email" value={form.email} onChange={handleChange} />
                <InputField id="phone" label="Phone" value={form.phone} onChange={handleChange} />
              </div>

              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm focus:ring-1 focus:ring-[#ff790a] resize-none"
                placeholder="Tell us what you're interested in..."
              />

              {error && <p className="text-red-400 text-sm">{error}</p>}
              {success && <p className="text-green-400 text-sm">Sent successfully.</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 sm:h-14 text-xs sm:text-sm uppercase tracking-wide rounded-xl bg-[#ff790a] text-white disabled:opacity-50"
              >
                {loading ? "Sending..." : "Submit Inquiry"}
              </button>
            </form>
          </motion.div>
        </div>

        {/* LOCATION */}
        <section>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-5xl"
          >
            <h2 className="text-2xl sm:text-4xl font-bold mb-4 sm:mb-6">
              Located in Awka 2.0
            </h2>

            <p className="text-white/60 text-sm sm:text-base mb-8 sm:mb-10 max-w-2xl">
              A structured expansion zone designed for modern living.
            </p>

            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </section>

      </div>
    </div>
  );
};

export default page;