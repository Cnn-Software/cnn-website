"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const galleryItems = [
  {
    id: 1,
    src: "/cnn-test.png",
    alt: "Aerial view of CNN Urban Villa",
    caption: "Master-planned from the ground up",
    size: "feature", // full width
    span: "The Estate",
  },
  {
    id: 2,
    src: "/model-2.png",
    alt: "Grand entrance lobby",
    caption: "Where first impressions last",
    size: "tall",
  },
  {
    id: 3,
    src: "/model-3.png",
    alt: " landscaped walkway",
    caption: "Green corridors connecting homes",
    size: "standard",
  },
  {
    id: 4,
    src: "/model-6.png",
    alt: "Penthouse living room",
    caption: "Double-height ceilings, endless light",
    size: "wide",
  },
  {
    id: 5,
    src: "/cnn-street-lights.png",
    alt: "Estate at dusk",
    caption: "Golden hour in the GRA",
    size: "feature",
    span: "Evening Atmosphere",
  },
 {
  id: 6,
  src: "/model-4.png",
  alt: "24/7 gated security",
  caption: "24/7 gated security & surveillance",
  size: "standard",
},
{
  id: 7,
  src: "/model-5.png",
  alt: "Well planned road network",
  caption: "Well-laid road network & infrastructure",
  size: "tall",
},
];

export default function AboutGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section ref={containerRef} className="bg-stone-50 py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        
       
        <div className="grid lg:grid-cols-12 gap-8 mb-20 lg:mb-32">
          <motion.div 
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-stone-500 mb-4 block">
              Visual Journey
            </span>
            <h2 className="text-4xl lg:text-6xl font-light text-stone-950 leading-[1.1]">
              Spaces that
              <span className="font-medium italic text-[#ff790a] block mt-2">
                breathe with you
              </span>
            </h2>
          </motion.div>
          
          <motion.div 
            className="lg:col-span-4 lg:col-start-8 flex items-end"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p className="text-stone-600 text-lg leading-relaxed">
              Every corner of CNN Urban Villa was designed with intention. 
              From the sun-lit corridors to the dusk-lit gardens, 
              this is living reimagined.
            </p>
          </motion.div>
        </div>

       
        <div className="space-y-8 lg:space-y-16">
          
         
          <GalleryItem item={galleryItems[0]} index={0} />

         
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-7">
              <GalleryItem item={galleryItems[1]} index={1} />
            </div>
            <div className="lg:col-span-5 lg:mt-24">
              <GalleryItem item={galleryItems[2]} index={2} />
            </div>
          </div>

         
          <div className="lg:px-20">
            <GalleryItem item={galleryItems[3]} index={3} />
          </div>

         
          <GalleryItem item={galleryItems[4]} index={4} />

         
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-5 lg:col-start-2">
              <GalleryItem item={galleryItems[5]} index={5} />
            </div>
            <div className="lg:col-span-5 lg:mt-12">
              <GalleryItem item={galleryItems[6]} index={6} />
            </div>
          </div>

        </div>

       
        <motion.div 
          className="mt-24 lg:mt-40 text-center max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-2xl lg:text-3xl font-light text-stone-800 leading-relaxed">
            "Architecture should speak of its time and place, 
            but yearn for timelessness."
          </p>
          <span className="mt-4 inline-block text-sm text-stone-500 uppercase tracking-widest">
            — Frank Gehry
          </span>
        </motion.div>

      </div>
    </section>
  );
}

// Individual Gallery Item Component
function GalleryItem({ item, index }: { item: typeof galleryItems[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Subtle parallax - only 20px movement, very restrained
  const y = useTransform(scrollYProgress, [0, 1], [20, -20]);

  const aspectRatio = {
    feature: "aspect-[21/9]",
    wide: "aspect-[16/9]",
    tall: "aspect-[3/4]",
    standard: "aspect-[4/3]",
  }[item.size];

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.9, 
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1] 
      }}
    >
     
      {item.span && (
        <div className="absolute -top-8 left-0 text-xs uppercase tracking-[0.2em] text-stone-400 font-medium">
          {item.span}
        </div>
      )}

     
      <div className={`relative overflow-hidden bg-stone-200 ${aspectRatio}`}>
        <motion.div 
          className="absolute inset-0"
          style={{ y }}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            sizes="(max-width: 1024px) 100vw, 80vw"
          />
        </motion.div>
        
       
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
       
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
          <p className="text-white text-lg lg:text-xl font-light">
            {item.caption}
          </p>
        </div>

       
        <div className="absolute top-4 right-4 text-white/30 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          0{index + 1}
        </div>
      </div>

     
      <div className="mt-4 lg:hidden">
        <p className="text-stone-600 text-sm">{item.caption}</p>
      </div>
    </motion.div>
  );
}