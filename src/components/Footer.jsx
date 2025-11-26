import React from 'react'

export default function Footer(){
  return (
    <footer className="w-full py-8 px-6 bg-transparent border-t border-white/6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/images/logo.png" alt="logo" className="w-10 h-10 object-contain" />
          <div>
            <div className="font-semibold">Pravah Freelance</div>
            <div className="text-xs text-gray-400">© {new Date().getFullYear()} Vighnesh Gorade</div>
          </div>
        </div>

        <div className="text-sm text-gray-300">Designed & built by Vighnesh • <a href="#contact" className="underline">Hire</a></div>
      </div>
    </footer>
  )
}
