import React from 'react'
import { motion } from 'framer-motion'

export default function Contact(){
  return (
    <motion.div initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.5}}>
      <h2 className="text-3xl font-semibold mb-4">Contact</h2>
      <p className="text-gray-300 mb-6">Interested in hiring or collaborating? Send a message or reach out on socials.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ContactCard label="Email" value="vighnesh@example.com" />
        <ContactCard label="Location" value="Mumbai, India" />
      </div>
    </motion.div>
  )
}

function ContactCard({label, value}){
  return (
    <div className="bg-[#0b0b0b] p-6 rounded-lg border border-white/6">
      <div className="text-sm text-gray-400">{label}</div>
      <div className="mt-2 font-medium">{value}</div>
    </div>
  )
}
