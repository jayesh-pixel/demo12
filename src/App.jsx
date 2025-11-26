import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <section id="about" className="max-w-6xl mx-auto px-6 py-24">
          <About />
        </section>
        <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
          <Projects />
        </section>
        <section id="contact" className="max-w-6xl mx-auto px-6 py-24">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  )
}
