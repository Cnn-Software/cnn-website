import { fadeIn } from "@/app/constants";
import { motion } from "framer-motion";
import CustomPillButton from "../ui/CustomPillButton";

const TakeAction = () => {
  return (
    <section className="py-32 lg:py-48 bg-muted/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
          }}
          variants={fadeIn}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-8">
            Take Action
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-8 leading-tight">
            Secure Your Plot in CNN Urban Villa.
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Plots are strictly limited to maintain the estate's low-density,
            premium character. Take advantage of current pricing before the next
            infrastructure milestone.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <CustomPillButton
              href="/contact"
              text="Book a Site Inspection"
              className="rounded-none bg-foreground text-background hover:bg-accent hover:text-accent-foreground h-14 px-10 text-sm font-medium tracking-wide uppercase border"
            />

            <CustomPillButton
              text="Speak to an Advisor"
              href="/contact"
              className="rounded-none border-foreground text-foreground hover:bg-foreground hover:text-background h-14 px-10 text-sm font-medium tracking-wide uppercase border"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TakeAction;
