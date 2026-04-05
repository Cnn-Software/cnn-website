import { fadeIn } from '@/app/constants'
import {motion} from 'framer-motion'

const MasterPlan = () => {
  return (
         <section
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
                 className="lg:col-span-4 lg:order-last"
               >
                 <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
                   The Masterplan
                 </div>
                 <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">
                   Designed for Order.
                   <br />
                   Built for Generations.
                 </h2>
                 <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                   The estate layout maximizes privacy, optimizes traffic flow, and
                   ensures equitable access to all amenities. Every plot is
                   perfectly proportioned and clearly demarcated.
                 </p>
   
                 <div className="space-y-6 border-t border-dashed border-[#ff790a] pt-8">
                   <div className="flex justify-between items-center">
                     <span className="text-muted-foreground">Plot Sizes</span>
                     <span className="font-mono font-medium">
                       500sqm, 750sqm & 1000sqm
                     </span>
                   </div>
                   <div className="flex justify-between items-center">
                     <span className="text-muted-foreground">Road Coverage</span>
                     <span className="font-mono font-medium">
                       25% of Total Area
                     </span>
                   </div>
                   <div className="flex justify-between items-center">
                     <span className="text-muted-foreground">Green Spaces</span>
                     <span className="font-mono font-medium">15% Dedicated</span>
                   </div>
                   <div className="flex justify-between items-center">
                     <span className="text-muted-foreground">Title</span>
                     <div className='flex flex-col'>
                       <span className="font-mono font-medium">Registerd Surv.</span>
                     <span className="font-mono font-medium">Deed of Subdivision</span>
                     <span className="font-mono font-medium">C of O</span>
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
                 className="lg:col-span-8 lg:order-first relative"
               >
                 <div className="aspect-4/3 bg-muted overflow-hidden border border-border p-2">
                   <img
                     src="/banner-3.png"
                     alt="Estate Layout Plan"
                     className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                   />
                 </div>
                 {/* Abstract overlay elements to suggest a plan */}
                 <div className="absolute top-8 left-8 w-24 h-24 border border-foreground/20 mix-blend-difference" />
                 <div className="absolute bottom-12 right-12 w-48 h-32 border border-foreground/20 mix-blend-difference" />
               </motion.div>
             </div>
           </div>
         </section>
  )
}

export default MasterPlan
