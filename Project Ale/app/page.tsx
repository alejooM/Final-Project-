'use client'

import { useState } from 'react'
import Link from 'next/link'
import MatrixBackground from '@/components/MatrixBackground'
import Typewriter from '@/components/Typewriter'
import styles from './page.module.css'

export default function Home() {
  const [matrixEnabled, setMatrixEnabled] = useState(true)

  return (
    <>
      <MatrixBackground enabled={matrixEnabled} onToggle={() => setMatrixEnabled(!matrixEnabled)} />
      
      <div className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>
            Aprende Ethical Hacking.<br />
            Protege lo que importa.
          </h1>
          
          <p className={styles.subtitle}>
            <Typewriter 
              text="Cursos prácticos — Laboratorios — Pentests autorizados"
              speed={80}
            />
          </p>
          
          <div className={styles.ctaGroup}>
            <Link href="/cursos" className={`${styles.cta} ${styles.ctaPrimary}`}>
              Empezar gratis
            </Link>
            <Link href="/servicios#contacto" className={`${styles.cta} ${styles.ctaSecondary}`}>
              Solicita un pentest
            </Link>
          </div>
        </div>
      </div>

      <section className={styles.features}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>¿Por qué CornerSec?</h2>
          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <h3>Entornos Controlados</h3>
              <p>
                Todos nuestros cursos y laboratorios se realizan en entornos controlados y seguros. 
                Nunca atacamos sistemas reales sin autorización.
              </p>
            </div>
            <div className={styles.featureCard}>
              <h3>Formación Práctica</h3>
              <p>
                Aprende con ejercicios reales en laboratorios virtuales. 
                Desarrolla habilidades prácticas de seguridad informática.
              </p>
            </div>
            <div className={styles.featureCard}>
              <h3>Pentesting Autorizado</h3>
              <p>
                Servicios profesionales de pentesting con contrato y autorización expresa. 
                Cumplimos con todas las normativas legales.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

