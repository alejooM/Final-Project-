import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Labs y Dojo — CornerSec',
  description: 'Laboratorios controlados y recursos para practicar ethical hacking de forma segura y legal.',
  keywords: 'labs CTF, laboratorios ethical hacking, entornos controlados',
}

export default function LabsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Labs / Dojo</h1>
        <p className={styles.subtitle}>
          Practica ethical hacking en entornos controlados y seguros
        </p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Configurar tu laboratorio local</h2>
          <p className={styles.sectionText}>
            Aprende a montar tu propio laboratorio de seguridad usando Docker y máquinas virtuales. 
            Todos los ejercicios se realizan en entornos aislados y controlados.
          </p>

          <div className={styles.codeBlock}>
            <div className={styles.codeHeader}>
              <span>Configuración básica con Docker</span>
            </div>
            <pre className={styles.code}>
{`# Crear red aislada para el laboratorio
docker network create --subnet=172.20.0.0/16 lab-network

# Ejecutar contenedor de práctica (ejemplo)
docker run -d --name lab-container \\
  --network lab-network \\
  -p 8080:80 \\
  vulnerables/web-dvwa

# Verificar que el contenedor está corriendo
docker ps

# Acceder al laboratorio
# http://localhost:8080`}
            </pre>
          </div>

          <div className={styles.warning}>
            <strong>⚠️ Importante:</strong> Estos comandos son solo para configurar entornos de práctica locales. 
            Nunca ejecutes exploits en sistemas reales sin autorización expresa.
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Recursos públicos recomendados</h2>
          <p className={styles.sectionText}>
            Plataformas legítimas donde puedes practicar ethical hacking de forma segura:
          </p>

          <div className={styles.resourceGrid}>
            <div className={styles.resourceCard}>
              <h3>VulnHub</h3>
              <p>Máquinas virtuales vulnerables diseñadas para prácticas legales en entornos controlados.</p>
              <a 
                href="https://www.vulnhub.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.resourceLink}
              >
                Visitar VulnHub →
              </a>
            </div>

            <div className={styles.resourceCard}>
              <h3>TryHackMe</h3>
              <p>Plataforma de aprendizaje con laboratorios interactivos y guiados en entornos seguros.</p>
              <a 
                href="https://tryhackme.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.resourceLink}
              >
                Visitar TryHackMe →
              </a>
            </div>

            <div className={styles.resourceCard}>
              <h3>CTFd</h3>
              <p>Plataforma open-source para crear y gestionar competiciones CTF en entornos controlados.</p>
              <a 
                href="https://ctfd.io" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.resourceLink}
              >
                Visitar CTFd →
              </a>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Retos y VMs simuladas</h2>
          <p className={styles.sectionText}>
            Próximamente: área de retos personalizados y máquinas virtuales simuladas. 
            Esta sección se integrará con CTFd para ofrecer una experiencia completa de aprendizaje.
          </p>
          <div className={styles.placeholder}>
            <p>🚧 En desarrollo</p>
            <p className={styles.placeholderNote}>
              Estamos trabajando en integrar una plataforma de retos donde podrás practicar 
              en entornos controlados y seguros.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

