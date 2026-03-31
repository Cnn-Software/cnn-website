import { fadeIn, staggerContainer } from '@/app/constants'
import {motion} from 'framer-motion'
import { Award, Route, Shield, TrendingUp } from 'lucide-react'

const UrbanShowcase = () => {
  return (
         <section
           id="why"
           className="py-24 lg:py-32 bg-muted/5 border-b border-border"
         >
           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
             <motion.div
               initial="hidden"
               whileInView="visible"
               viewport={{
                 once: true,
               }}
               variants={fadeIn}
               className="text-center max-w-3xl mx-auto mb-20"
             >
               <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
                 Why CNN Urban Villa <span className='text-[#ff790a]'>?</span>
               </h2>
               <p className="text-xl text-muted-foreground">
                 Beyond just land, we are offering a secure, structured, and highly
                 appreciable asset.
               </p>
             </motion.div>
   
             <motion.div
               initial="hidden"
               whileInView="visible"
               viewport={{
                 once: true,
                 margin: '-50px',
               }}
               variants={staggerContainer}
               className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16 lg:gap-y-24 max-w-5xl mx-auto"
             >
               {[
                 {
                   icon: Shield,
                   title: 'Security First',
                   desc: 'In an unpredictable world, your home should be a fortress. With 24/7 surveillance, gated access, and high perimeter walls, security is our foundational promise.',
                 },
                 {
                   icon: Route,
                   title: 'Strategic Planning',
                   desc: 'No haphazard development. Every plot, road, and utility line has been planned with precision to prevent flooding and ensure smooth traffic flow.',
                 },
                 {
                   icon: TrendingUp,
                   title: 'Investment Value',
                   desc: 'Located in a Government Reserved Area, the estate is immune to sudden zoning changes, ensuring consistent, aggressive appreciation of your asset over time.',
                 },
                 {
                   icon: Award,
                   title: 'Developer Credibility',
                   desc: 'Backed by CNN Developers, a firm with a proven track record of delivering on promises, securing valid titles, and completing infrastructure on schedule.',
                 },
               ].map((point, idx) => (
                 <motion.div key={idx} variants={fadeIn} className="flex gap-6">
                   <div className="font-mono text-4xl font-light text-muted-foreground/30 pt-1">
                     0{idx + 1}
                   </div>
                   <div>
                     <h3 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-3">
                       {point.title}
                     </h3>
                     <p className="text-muted-foreground leading-relaxed">
                       {point.desc}
                     </p>
                   </div>
                 </motion.div>
               ))}
             </motion.div>
           </div>
         </section>
  )
}

export default UrbanShowcase
