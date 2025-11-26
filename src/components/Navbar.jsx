import React from 'react'

export default function Navbar(){
  return (
    <nav className="w-full py-4 px-6 lg:px-12 flex items-center justify-between fixed top-0 left-0 z-40 bg-[rgba(10,10,10,0.35)] backdrop-blur-md">
      <div className="flex items-center gap-3">
        <img src="/images/logo.png" alt="Pravah Freelance" className="w-12 h-12 object-contain" />
        <div>
          <div className="text-white font-extrabold tracking-tight">Pravah Freelance</div>
          <div className="text-xs text-gray-300 -mt-0.5">Digital Creative Agency</div>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm text-gray-200">
        <a href="#about" className="hover:text-white transition">About</a>
        <a href="#projects" className="hover:text-white transition">Projects</a>
        <a href="#contact" className="hover:text-white transition">Contact</a>
      </div>

      <div className="md:hidden">
        <MobileMenu />
      </div>
    </nav>
  )
}

function MobileMenu(){
  const [open, setOpen] = React.useState(false)
  return (
    <div className="relative">
      <button aria-label="menu" onClick={()=>setOpen(v=>!v)} className="p-2 border border-white/10 rounded-md">
        <svg width="20" height="12" fill="none" viewBox="0 0 20 12" xmlns="http://www.w3.org/2000/svg"><path stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M1 1h18M1 6h18M1 11h18"/></svg>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-[#0b0b0b] border border-white/6 rounded-md shadow-lg p-3">
          <a href="#about" className="block py-2">About</a>
          <a href="#projects" className="block py-2">Projects</a>
          <a href="#contact" className="block py-2">Contact</a>
        </div>
      )}
    </div>
  )
}
