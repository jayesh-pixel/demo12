import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="min-h-[74vh] flex items-center" style={{paddingTop: '84px'}}>
      <div className="w-full max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{opacity:0, x:-20}} whileInView={{opacity:1, x:0}} viewport={{once:true}} transition={{duration:0.7}}>
            <div className="hero-overlay p-10 rounded-2xl">
              <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight">Vighnesh Gorade</h1>
              <p className="mt-4 text-xl text-gray-300">Product Visualizer & CG Generalist</p>

              <p className="mt-8 text-gray-300 max-w-xl">I create cinematic product visuals and high-end CG that bring designs to life. Specializing in product stills, look-dev and photoreal renders.</p>

              <div className="mt-8 flex items-center gap-4">
                <a href="#projects" className="inline-block px-6 py-3 rounded-md bg-brand-yellow text-black font-semibold">View Work</a>
                <a href="#contact" className="text-sm text-gray-300 underline">Hire Me</a>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.9}}>
            <div className="w-full h-72 lg:h-96 rounded-2xl overflow-hidden border border-white/6 flex items-center justify-center bg-gradient-to-br from-black/40 to-black/10">
              <img src="/images/logo.png" alt="logo" className="w-3/4 opacity-90 mix-blend-screen" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
