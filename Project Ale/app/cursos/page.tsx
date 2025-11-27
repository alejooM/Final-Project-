import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Cursos de Ethical Hacking — CornerSec',
  description: 'Cursos prácticos de ethical hacking en entornos controlados. Aprende seguridad informática de forma ética y legal.',
  keywords: 'curso ethical hacking, formación ciberseguridad, labs CTF',
}

const courses = [
  {
    id: 1,
    title: 'Laboratorio básico de entorno local',
    description: 'Aprende a configurar tu propio laboratorio de seguridad en un entorno local controlado. Configuración de VMs, Docker y herramientas esenciales.',
    price: 'Gratis',
    thumbnail: '/api/placeholder/400/250',
    level: 'Principiante',
  },
  {
    id: 2,
    title: 'Fundamentos de WebSec (prevención y conceptos)',
    description: 'Comprende los conceptos fundamentales de seguridad web. Aprende sobre vulnerabilidades comunes y cómo prevenir ataques en entornos controlados.',
    price: 'Pago',
    thumbnail: '/api/placeholder/400/250',
    level: 'Intermedio',
  },
  {
    id: 3,
    title: 'CTF para principiantes (teoría y práctica en VMs)',
    description: 'Introducción a los Capture The Flag. Practica en VMs seguras y aprende técnicas de hacking ético en entornos controlados.',
    price: 'Pago',
    thumbnail: '/api/placeholder/400/250',
    level: 'Principiante',
  },
]

export default function CursosPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Cursos de Ethical Hacking</h1>
        <p className={styles.subtitle}>
          Formación práctica en entornos controlados. Todos los ejercicios se realizan en laboratorios seguros.
        </p>

        <div className={styles.courseGrid}>
          {courses.map((course) => (
            <div key={course.id} className={styles.courseCard}>
              <div className={styles.thumbnail}>
                <div className={styles.thumbnailPlaceholder}>
                  <span>📚</span>
                </div>
                <span className={`${styles.badge} ${course.price === 'Gratis' ? styles.badgeFree : styles.badgePaid}`}>
                  {course.price}
                </span>
              </div>
              
              <div className={styles.cardContent}>
                <span className={styles.level}>{course.level}</span>
                <h2 className={styles.courseTitle}>{course.title}</h2>
                <p className={styles.courseDescription}>{course.description}</p>
                
                <Link href={`/cursos/${course.id}`} className={styles.viewButton}>
                  Ver curso
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.note}>
          <p>
            <strong>Nota importante:</strong> Todos los cursos incluyen ejercicios prácticos realizados exclusivamente 
            en entornos controlados y laboratorios virtuales. No se realizan ataques a sistemas reales.
          </p>
        </div>
      </div>
    </div>
  )
}

