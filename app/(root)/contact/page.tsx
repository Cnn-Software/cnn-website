"use client";
import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";
import CustomPillButton from "../../components/ui/CustomPillButton";
import InputField from "@/app/components/ui/InputField";

const page = () => {
  return (
    <div className="w-full pt-24 pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="max-w-4xl mb-24"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[1.1]">
            Private Inquiries.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
            We invite you to connect with our advisory team to discuss your real
            estate objectives with absolute discretion.
          </p>
        </motion.div>

        {/* Contact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
          {/* Left Column - Info */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{
              delay: 0.1,
            }}
            className="lg:col-span-5"
          >
            <div className="mb-16">
              <h3 className="text-2xl font-bold tracking-tight mb-8">
                Global Headquarters
              </h3>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  1000 Avenue of the Americas
                  <br />
                  Penthouse Suite
                  <br />
                  New York, NY 10018
                </p>
                <div className="pt-4 border-t border-border">
                  <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Direct Line
                  </div>
                  <a
                    href="tel:+12125550199"
                    className="text-foreground hover:text-accent transition-colors font-medium"
                  >
                    +1 (212) 555-0199
                  </a>
                </div>
                <div className="pt-4 border-t border-border">
                  <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Email
                  </div>
                  <a
                    href="mailto:inquiries@edifice.com"
                    className="text-foreground hover:text-accent transition-colors font-medium"
                  >
                    inquiries@edifice.com
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold tracking-tight mb-8">
                Press & Media
              </h3>
              <div className="space-y-6 text-lg text-muted-foreground">
                <div className="pt-4 border-t border-border">
                  <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
                    Media Relations
                  </div>
                  <a
                    href="mailto:press@edifice.com"
                    className="text-foreground hover:text-accent transition-colors font-medium"
                  >
                    press@edifice.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{
              delay: 0.2,
            }}
            className="lg:col-span-7 bg-muted/30 p-8 lg:p-12 border border-border"
          >
            <h3 className="text-3xl font-bold tracking-tight mb-8">
              Connect with an Advisor
            </h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             
                  <InputField
                    id="firstName"
                    label="First Name"
                    placeholder="Jane"
                  />

                  <InputField
                    id="lastName"
                    label="Last Name"
                    placeholder="Doe"
                  />
               
              </div>

              <div className="space-y-2">
                  <InputField
                    id="email"
                    label="Email Address"
                    placeholder="raymond@gmail.com"
                  />
              </div>

              <div className="space-y-2">
         
                 <InputField
                    id="phone"
                    type="number"
                    label="Phone Number"
                    placeholder="+1 (555) 000-0000"
                  />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="interest"
                  className="font-mono text-xs uppercase tracking-widest text-muted-foreground"
                >
                  Area of Interest
                </label>
                {/* <Select>
                  <SelectTrigger className="rounded-none border-foreground/20 h-14 bg-background">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent className="rounded-none">
                    <SelectItem value="buy">Acquiring a Property</SelectItem>
                    <SelectItem value="sell">Selling a Property</SelectItem>
                    <SelectItem value="advisory">General Advisory</SelectItem>
                    <SelectItem value="press">Press Inquiry</SelectItem>
                  </SelectContent>
                </Select> */}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="font-mono text-xs uppercase tracking-widest text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="flex w-full rounded-none border border-foreground/20 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                  placeholder="How may we assist you?"
                />
              </div>

              <CustomPillButton
                text="Submit Inquiry"
                className="w-full  bg-black text-white rounded-[8px] hover:bg-accent hover:text-accent-foreground h-14 text-sm font-medium tracking-wide uppercase mt-8 border "
              />
            </form>
          </motion.div>
        </div>

        {/* Global Offices */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
              Global Presence
            </h2>
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-4 md:mt-0">
              Offices
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
            {[
              {
                city: "New York",
                address: "1000 Avenue of the Americas",
                img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800",
              },
              {
                city: "London",
                address: "15 Berkeley Square, Mayfair",
                img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800",
              },
              {
                city: "Los Angeles",
                address: "9000 Sunset Boulevard",
                img: "https://images.unsplash.com/photo-1580659324420-c2288ff0f4e1?w=800",
              },
            ].map((office, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                }}
                variants={fadeIn}
                transition={{
                  delay: idx * 0.1,
                }}
                className="group"
              >
                <div className="aspect-[16/9] bg-muted mb-6 overflow-hidden">
                  <img
                    src={office.img}
                    alt={office.city}
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-2">
                  {office.city}
                </h3>
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {office.address}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default page;
