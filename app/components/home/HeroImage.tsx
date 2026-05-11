import {motion} from 'framer-motion'
import Link from 'next/link'

const HeroImage = () => {
  return (
    <div className='w-full max-w-7xl mx-auto'>
              <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            delay: 0.5,
          }}
          className="relative mt-14 md:mt-20"
        >
          <div
        
          className="relative rounded-2xl overflow-hidden aspect-4/3 sm:aspect-video md:aspect-16/8 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)]">
            <Link   href="/estate">
            <img
              src="/cnn-test.png"
              alt="CNN Urban Villa estate aerial view in Awka"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white">
              <p className="text-[10px] uppercase tracking-widest text-white/70 font-medium mb-1">
                Now Selling · Flagship Estate
              </p>
              <p className="text-xl md:text-3xl font-display font-semibold">
                CNN Urban villa, Awka
              </p>
            </div>
            {/* Floating stats card */}
            <div className="hidden md:flex absolute bottom-8 right-8 bg-white/95 backdrop-blur-sm border border-black/5 rounded-xl px-5 py-4 items-center gap-4 shadow-lg">
              <div>
             
                <p className="text-xl font-display italic font-bold text-ink">
                 Akụ-luo-ụnọ
                </p>
              </div>
              <div className="w-px h-10 bg-black/10" />
              <div>
                <p className="text-xs text-ink-soft  tracking-wider font-medium">
               Bringing wealth home
                </p>
             
              </div>
            </div>
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
     <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.7 }}
  className="mt-16 md:mt-24 max-w-2xl mx-auto text-center"
>
  <p className="text-sm font-medium text-gray-400 tracking-widest uppercase mb-6">
    Plot Sizes
  </p>

  <div className="flex items-center justify-center gap-2 text-ink">
    <span className="text-2xl md:text-4xl font-display font-semibold tracking-tight">
      500<span className="text-lg md:text-2xl font-normal text-gray-400 ml-0.5">sqm</span>
    </span>
    
    <span className="text-gray-300 mx-2 md:mx-4">|</span>
    
    <span className="text-2xl md:text-4xl font-display font-semibold tracking-tight">
      750<span className="text-lg md:text-2xl font-normal text-gray-400 ml-0.5">sqm</span>
    </span>
    
    <span className="text-gray-300 mx-2 md:mx-4">|</span>
    
    <span className="text-2xl md:text-4xl font-display font-semibold tracking-tight">
      1000<span className="text-lg md:text-2xl font-normal text-gray-400 ml-0.5">sqm</span>
    </span>
  </div>
</motion.div>
    </div>
  )
}

export default HeroImage
