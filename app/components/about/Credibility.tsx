import { fadeIn, staggerContainer } from '@/app/constants'
import {motion} from 'framer-motion'

const Credibility = () => {
  return (
         <section className="py-24 lg:py-32 border-t border-white/5 relative">
           <div
             className="absolute top-0 left-0 w-full h-[1px]"
             style={{
               background:
                 "linear-gradient(90deg, transparent 0%, #ff790a 50%, transparent 100%)",
               opacity: 0.5,
             }}
           />
   
           <div className="container mx-auto px-4 sm:px-6 lg:px-8">
             <motion.div
               initial="hidden"
               whileInView="visible"
               viewport={{
                 once: true,
                 margin: "-50px",
               }}
               variants={staggerContainer}
               className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center"
             >
               {[
                 {
                   value: "500+",
                   label: "Plots Sold",
                 },
                 {
                   value: "10+",
                   label: "Estates Developed",
                 },
                 {
                   value: "2,000+",
                   label: "Happy Clients",
                 },
                 {
                   value: "12+",
                   label: "Years Experience",
                 },
               ].map((stat, idx) => (
                 <motion.div
                   key={idx}
                   variants={fadeIn}
                   className="flex flex-col items-center py-8 border-r border-white/5 last:border-0"
                 >
                   <div className="font-mono text-5xl md:text-6xl lg:text-7xl font-light tracking-tighter mb-4">
                     {stat.value}
                   </div>
                   <div
                     className="text-xs font-medium uppercase tracking-widest"
                     style={{
                       color: "#888888",
                     }}
                   >
                     {stat.label}
                   </div>
                 </motion.div>
               ))}
             </motion.div>
           </div>
         </section>
  )
}

export default Credibility
