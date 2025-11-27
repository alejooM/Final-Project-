'use client'

import { useState } from 'react'
import Link from 'next/link'
import Logo from './Logo'
import styles from './Header.module.css'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className={styles.header} role="banner">
      <div className={styles.container}>
        <Link href="/" className={styles.logoLink} aria-label="CornerSec - Inicio">
          <Logo />
        </Link>
        
        <nav className={styles.nav} role="navigation" aria-label="Navegación principal">
          <button
            className={styles.menuToggle}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          <ul 
            id="main-menu"
            className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ''}`}
          >
            <li><Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
            <li><Link href="/cursos" onClick={() => setIsMenuOpen(false)}>Cursos</Link></li>
            <li><Link href="/labs" onClick={() => setIsMenuOpen(false)}>Labs</Link></li>
            <li><Link href="/servicios" onClick={() => setIsMenuOpen(false)}>Servicios</Link></li>
            <li><Link href="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link></li>
            <li><Link href="/contacto" onClick={() => setIsMenuOpen(false)}>Contacto</Link></li>
            <li><Link href="/login" onClick={() => setIsMenuOpen(false)} className={styles.loginLink}>Login</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

