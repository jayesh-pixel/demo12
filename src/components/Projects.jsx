import React from 'react'
import { motion } from 'framer-motion'

const sample = [
  { id:1, title:'Product Still — Concept A', desc:'High-end photoreal render for a consumer product.', img:'/images/sample1.jpg' },
  { id:2, title:'Look-dev Study', desc:'Material & shader exploration.', img:'/images/sample2.jpg' },
  { id:3, title:'Packaging Render', desc:'Studio still for packaging presentation.', img:'/images/sample3.jpg' },
]

export default function Projects(){
  return (
    <motion.div initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{duration:0.6}}>
      <h2 className="text-3xl font-semibold mb-6">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sample.map(p=> (
          <motion.a key={p.id} href="#contact" whileHover={{scale:1.02}} className="group block rounded-xl overflow-hidden border border-white/6 bg-[#070707]">
            <div className="h-48 bg-gray-800 flex items-center justify-center overflow-hidden">
              <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
            </div>
            <div className="p-4">
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm text-gray-400 mt-2">{p.desc}</div>
            </div>
          </motion.a>
        ))}
      </div>
    </motion.div>
  )
}
