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
                <p className="text-xs text-ink-soft uppercase tracking-wider font-medium">
                  Plot size
                </p>
                <p className="text-xl font-display font-bold text-ink">
                 750sqm
                </p>
              </div>
              <div className="w-px h-10 bg-black/10" />
              <div>
                <p className="text-xs text-ink-soft uppercase tracking-wider font-medium">
                  Plot size
                </p>
                <p className="text-xl font-display font-bold text-ink">
                  500 sqm
                </p>
              </div>
            </div>
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.7,
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 md:mt-24 max-w-4xl mx-auto"
        >
          {[
            {
              num: "500",
              label: "sqm",
            },
            {
              num: "750",
              label: "sqm",
            },
            {
              num: "1000",
              label: "sqm",
            },
            {
              num: "On",
              label: "100% Dry land",
            },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl md:text-5xl font-display font-semibold text-ink tracking-tight">
                {s.num}
              </p>
              <p className="text-xs md:text-sm text-ink-mid mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>
    </div>
  )
}

export default HeroImage
