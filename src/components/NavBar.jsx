import { useState, useEffect } from 'react'

function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 bg-surface/80 dark:bg-inverse-surface/80 backdrop-blur-md border-b border-outline-variant/30 transition-all duration-300 ease-in-out ${isScrolled ? 'py-2 shadow-md' : 'py-4 shadow-sm'}`}>
      <div className="max-w-container-max mx-auto px-margin-desktop py-4 flex justify-between items-center">
        <span className="font-headline-lg text-headline-lg tracking-tight text-primary dark:text-primary-fixed uppercase">BASIC METEOROLOGY TRAINING</span>
        <div className="hidden md:flex gap-8 items-center">
          <a className="font-label-caps text-label-caps text-secondary dark:text-secondary-fixed-dim hover:text-primary transition-colors" href="#participants">Participants</a>
          <a className="font-label-caps text-label-caps text-secondary dark:text-secondary-fixed-dim hover:text-primary transition-colors" href="#speakers">Speakers</a>
          <a className="font-label-caps text-label-caps text-secondary dark:text-secondary-fixed-dim hover:text-primary transition-colors" href="#gallery">Gallery</a>
          <a className="font-label-caps text-label-caps text-secondary dark:text-secondary-fixed-dim hover:text-primary transition-colors" href="#contact">Contact</a>
          <button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-label-caps text-label-caps hover:opacity-80 transition-opacity">View Training Gallery</button>
        </div>
        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-primary">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  )
}

export default NavBar
