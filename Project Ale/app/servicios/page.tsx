import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Servicios de Pentesting — CornerSec',
  description: 'Servicios profesionales de pentesting autorizado. Auditorías de seguridad con contrato y alcance definido.',
  keywords: 'pentesting autorizado, auditoría seguridad, servicios ciberseguridad',
}

const packages = [
  {
    name: 'Básico',
    price: 'Desde €1,500',
    description: 'Ideal para pequeñas empresas y aplicaciones web',
    deliverables: [
      'Informe PDF con vulnerabilidades encontradas',
      'Recomendaciones de remediación',
      'Reunión de cierre (1 hora)',
    ],
  },
  {
    name: 'Avanzado',
    price: 'Desde €3,500',
    description: 'Para empresas medianas con infraestructura compleja',
    deliverables: [
      'Informe PDF detallado con vulnerabilidades',
      'Recomendaciones priorizadas de remediación',
      'Reunión de cierre (2 horas)',
      'Seguimiento de 30 días',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Personalizado',
    description: 'Soluciones completas para grandes organizaciones',
    deliverables: [
      'Informe ejecutivo y técnico completo',
      'Roadmap de remediación',
      'Reunión de cierre y presentación',
      'Seguimiento de 90 días',
      'Formación para el equipo',
    ],
  },
]

export default function ServiciosPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Servicios de Pentesting</h1>
        <p className={styles.subtitle}>
          Auditorías de seguridad profesionales realizadas con autorización expresa y contrato definido
        </p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Paquetes de servicios</h2>
          <div className={styles.packageGrid}>
            {packages.map((pkg, index) => (
              <div key={index} className={styles.packageCard}>
                <h3 className={styles.packageName}>{pkg.name}</h3>
                <div className={styles.packagePrice}>{pkg.price}</div>
                <p className={styles.packageDescription}>{pkg.description}</p>
                <div className={styles.deliverables}>
                  <h4>Entregables:</h4>
                  <ul>
                    {pkg.deliverables.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <Link href="/contacto" className={styles.ctaButton}>
                  Solicitar presupuesto
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} id="proceso">
          <h2 className={styles.sectionTitle}>Proceso de trabajo</h2>
          <div className={styles.processSteps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h3>NDA y Contrato</h3>
              <p>
                Firmamos un acuerdo de confidencialidad (NDA) y un contrato que define 
                claramente el alcance de las pruebas autorizadas.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3>Pago inicial</h3>
              <p>
                Se realiza un pago inicial (generalmente 50%) para iniciar el proyecto 
                y reservar las fechas acordadas.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3>Ejecución</h3>
              <p>
                Realizamos las pruebas de penetración autorizadas según el alcance definido, 
                siempre dentro de los límites legales acordados.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>4</div>
              <h3>Entrega de informe</h3>
              <p>
                Entregamos un informe detallado con las vulnerabilidades encontradas, 
                su severidad y recomendaciones de remediación.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>5</div>
              <h3>Reunión de cierre</h3>
              <p>
                Realizamos una reunión para explicar los hallazgos y responder 
                cualquier pregunta sobre las recomendaciones.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.legalNote}>
            <h3>⚠️ Importante</h3>
            <p>
              Todos nuestros servicios de pentesting requieren autorización expresa por escrito. 
              No realizamos pruebas en sistemas sin permiso. El alcance de las pruebas se define 
              claramente en el contrato antes de comenzar cualquier trabajo.
            </p>
            <Link href="/contrato-ejemplo" className={styles.contractLink}>
              Ver ejemplo de contrato →
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

