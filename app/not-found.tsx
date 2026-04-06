"use client";

import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col relative overflow-hidden">
      
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #1c1917 1px, transparent 1px),
                           linear-gradient(to bottom, #1c1917 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} />
      </div>

      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 2 }}
        className="absolute top-8 right-8 text-xs font-mono text-stone-400 tracking-widest hidden lg:block"
      >
        LAT: 06.2104° N<br />
        LNG: 007.0748° E<br />
        ELEV: 48M
      </motion.div>

      <main className="flex-1 flex items-center justify-center relative z-10">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="w-12 h-[1px] bg-orange-600" />
              <span className="text-xs uppercase tracking-[0.3em] text-stone-500 font-medium">
                Error Code 404
              </span>
            </motion.div>

            
            <div className="grid lg:grid-cols-12 gap-12 items-end">
              
              
              <motion.div 
                className="lg:col-span-7"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <h1 className="text-[120px] sm:text-[160px] lg:text-[200px] font-light text-stone-950 leading-none tracking-tighter relative">
                  404
                  <motion.span 
                    className="absolute -top-4 -right-4 w-3 h-3 bg-orange-600 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  />
                </h1>
                
                <div className="mt-6 space-y-2">
                  <p className="text-2xl sm:text-3xl font-light text-stone-800 leading-tight">
                    This plot does not exist<br />
                    in our development.
                  </p>
                  <p className="text-stone-500 max-w-md">
                    The page you're looking for may have been moved, renamed, 
                    or is still in the planning phase.
                  </p>
                </div>
              </motion.div>

              
              <motion.div 
                className="lg:col-span-5"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              >
                
                <div className="bg-white/80 backdrop-blur-xl border border-stone-200/50 p-8 rounded-2xl shadow-sm">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-medium text-stone-950 mb-1">Return to Base</h3>
                      <p className="text-sm text-stone-500">
                        Navigate back to the main estate or explore available properties.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Link 
                      href="/"
                      className="group flex items-center justify-between w-full px-6 py-4 bg-stone-950 text-white rounded-full text-sm font-medium hover:bg-orange-600 transition-colors duration-300"
                    >
                      <span className="flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        Back to Homepage
                      </span>
                      <span className="text-white/40 group-hover:text-white/80">01</span>
                    </Link>

                    <Link 
                      href="/properties"
                      className="group flex items-center justify-between w-full px-6 py-4 border border-stone-200 text-stone-800 rounded-full text-sm font-medium hover:border-stone-950 hover:bg-stone-50 transition-all duration-300"
                    >
                      <span className="flex items-center gap-2">
                        <Search className="w-4 h-4" />
                        View Properties
                      </span>
                      <span className="text-stone-400 group-hover:text-stone-600">02</span>
                    </Link>
                  </div>
                </div>

                
                <div className="mt-4 text-right">
                  <span className="text-[10px] font-mono text-stone-400 tracking-widest">
                    REF: CNN-404-NOTFOUND
                  </span>
                </div>
              </motion.div>
            </div>

            
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-stone-300 to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
            />
            
          </div>
        </div>
      </main>

      
      <motion.footer 
        className="py-6 text-center border-t border-stone-200/50 bg-white/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-xs text-stone-400 uppercase tracking-widest">
          CNN Urban Villa — Awka, Anambra State
        </p>
      </motion.footer>
    </div>
  );
}