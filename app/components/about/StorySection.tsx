import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";

const StorySection = () => {
  return (
    <section className="py-24 lg:py-32 relative z-10 overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: "-100px",
            }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8">
              Our Story
            </h2>
            <div
              className="w-12 h-[2px] mb-8"
              style={{
                backgroundColor: "#ff790a",
              }}
            />
            <div
              className="space-y-6 text-lg leading-relaxed"
              style={{
                color: "#888888",
              }}
            >
              <p>
                Founded in Awka, Anambra State, CNN Developers began with a
                clear mandate: to bring order, security, and premium
                infrastructure to the rapidly expanding real estate market in
                South-East Nigeria.
              </p>
              <p>
                We recognized a gap between the aspiration for homeownership and
                the reality of land acquisition. Too often, buyers faced
                unverified titles, poor planning, and delayed infrastructure. We
                set out to change that narrative.
              </p>
              <p>
                Today, our flagship project, CNN Urban Villa, stands as a
                testament to our commitment to excellence. We don't just sell
                land; we engineer communities built for generational wealth.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="relative h-[500px] md:h-[600px] w-full group"
          >
            {/* Back image */}
            <div
              className="absolute top-0 right-0 w-[65%] aspect-[4/5] rounded-xl overflow-hidden z-10   transition-all duration-500
    group-hover:translate-x-[20%] group-hover:-translate-y-[20%] group-hover:rotate-[-8deg] group-hover:scale-[0.95]"
            >
              <img
                src="/showcase3.png"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Left image */}
            <div
              className="absolute bottom-[10%] left-0 w-[55%] aspect-square rounded-xl overflow-hidden z-20  transition-all duration-500
    group-hover:-translate-x-[20%] group-hover:translate-y-[20%] group-hover:rotate-[8deg] group-hover:scale-[0.95]"
            >
              <img
                src="/showcase5.png"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500"
              />
            </div>

            {/* Front image */}
            <div
              className="absolute top-[20%] left-[15%] w-[40%] aspect-[3/4] rounded-xl overflow-hidden z-30   shadow-2xl transition-all duration-500
    group-hover:translate-x-[45%] group-hover:-translate-y-[25%] group-hover:rotate-[12deg] group-hover:scale-[1.05]"
            >
              <img
                src="/showcase2.png"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
