import { fadeIn } from '@/app/constants'
import {motion} from 'framer-motion'

const AboutTheDevelopers = () => {
  return (
         <section
           id="developer"
           className="py-24 lg:py-32 bg-background border-b border-border"
         >
           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
               <motion.div
                 initial="hidden"
                 whileInView="visible"
                 viewport={{
                   once: true,
                 }}
                 variants={fadeIn}
                 className="lg:col-span-5"
               >
                 <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
                   The Developer
                 </div>
                 <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">
                   CNN Developers
                 </h2>
                 <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                   We are a premier real estate development firm committed to
                   transforming the Nigerian landscape through structured, secure,
                   and sustainable estate projects.
                 </p>
                 <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                   With years of experience navigating the complexities of land
                   acquisition and infrastructure development, we deliver not just
                   plots, but peace of mind. Our titles are verified, our
                   infrastructure is tangible, and our word is our bond.
                 </p>
   
                 <div className="grid grid-cols-2 gap-8 border-t border-border pt-8">
                   <div>
                     <div className="font-mono text-4xl font-light tracking-tighter mb-2">
                       10+
                     </div>
                     <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                       Years Experience
                     </div>
                   </div>
                   <div>
                     <div className="font-mono text-4xl font-light tracking-tighter mb-2">
                       500+
                     </div>
                     <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                       Happy Clients
                     </div>
                   </div>
                 </div>
               </motion.div>
   
               <motion.div
                 initial="hidden"
                 whileInView="visible"
                 viewport={{
                   once: true,
                 }}
                 variants={fadeIn}
                 className="lg:col-span-7"
               >
                 <div className="aspect-video bg-muted overflow-hidden">
                   <img
                     src="/cnn-developers.png"
                     alt="Construction and development"
                     className="w-full h-full object-cover grayscale-0 hover:grayscale transition-all duration-700"
                   />
                 </div>
               </motion.div>
             </div>
           </div>
         </section>
  )
}

export default AboutTheDevelopers
