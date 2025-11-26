import React from 'react'
import { motion } from 'framer-motion'

export default function About(){
  return (
    <motion.div initial={{opacity:0, y:10}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.6}}>
      <h2 className="text-3xl font-semibold mb-4">About</h2>
      <p className="text-gray-300 max-w-3xl">Hello — I’m Vighnesh, a Product Visualizer & CG Generalist with experience in creating photoreal product renders, look-dev and presentation visuals for brands and products. I focus on lighting, composition and materials to bring concepts close to reality.</p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Stat title="Experience" value="4+ yrs" />
        <Stat title="Tools" value="Blender • KeyShot • Octane" />
        <Stat title="Services" value="Product Visuals • Look-dev • Retouch" />
      </div>
    </motion.div>
  )
}

function Stat({title, value}){
  return (
    <div className="bg-[#0b0b0b] p-5 rounded-lg border border-white/6">
      <div className="text-lg font-semibold">{value}</div>
      <div className="text-sm text-gray-400">{title}</div>
    </div>
  )
}
