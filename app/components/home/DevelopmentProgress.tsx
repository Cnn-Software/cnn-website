import { DEVELOPMENT_PROGRESS, fadeIn } from "@/app/constants";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const DevelopmentProgress = () => {
  const devRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: devScroll } = useScroll({
    target: devRef,
    offset: ["start start", "end end"],
  });
  const devX = useTransform(devScroll, [0, 1], ["0%", "-66.66%"]);

  return (
    <section className="bg-muted/10 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Live Updates
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
              Development Progress
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-md mt-6 md:mt-0">
            We believe in transparent execution. Watch the estate take shape as
            we hit our development milestones.
          </p>
        </div>
      </div>

      {/* Desktop Horizontal Scroll */}
      <div ref={devRef} className="hidden lg:block h-[300vh] relative">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <motion.div
            style={{
              x: devX,
            }}
            className="flex gap-8 px-8 w-[300vw]"
          >
            {DEVELOPMENT_PROGRESS.map((item, i) => (
              <div key={i} className="w-[calc(100vw/2.5)] shrink-0 group">
                <div className="aspect-4/3 bg-muted mb-8 overflow-hidden relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div
                    className={`absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 font-mono text-xs uppercase rounded-full tracking-widest border ${item.status === "Completed" ? "border-[#ff790a] " : "border-black"} ${item.status === "Planned" && "text-white border-white"}   `}
                  >
                    {item.status}
                  </div>
                </div>
                <div className="font-mono text-sm text-muted-foreground mb-2">
                  {item.stage}
                </div>
                <h3 className="text-2xl font-bold tracking-tight">
                  {item.title}
                </h3>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile Vertical Stack */}
      <div className="lg:hidden container mx-auto px-4 sm:px-6 pb-24">
        <div className="flex flex-col gap-16">
          {DEVELOPMENT_PROGRESS.map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                margin: "-50px",
              }}
              variants={fadeIn}
              className="group"
            >
              <div className="aspect-4/3 bg-muted mb-6 overflow-hidden relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 font-mono text-xs uppercase tracking-widest border border-border">
                  {item.status}
                </div>
              </div>
              <div className="font-mono text-sm text-muted-foreground mb-2">
                {item.stage}
              </div>
              <h3 className="text-2xl font-bold tracking-tight">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DevelopmentProgress;
