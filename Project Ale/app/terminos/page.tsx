import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Términos y Condiciones — CornerSec',
  description: 'Términos y condiciones de uso de CornerSec.',
}

export default function TerminosPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Términos y Condiciones</h1>
        <div className={styles.content}>
          <p><strong>Última actualización:</strong> Enero 2024</p>
          
          <section>
            <h2>1. Aceptación de los términos</h2>
            <p>
              Al acceder y usar este sitio web, aceptas estos términos y condiciones. 
              Si no estás de acuerdo, no uses este sitio.
            </p>
          </section>

          <section>
            <h2>2. Uso del sitio</h2>
            <p>
              Este sitio web está destinado a proporcionar información sobre nuestros 
              servicios de formación y pentesting autorizado. El uso debe ser legal y ético.
            </p>
          </section>

          <section>
            <h2>3. Servicios</h2>
            <p>
              Todos los servicios de pentesting se realizan con autorización expresa y contrato. 
              Los cursos y materiales educativos están destinados únicamente para fines educativos 
              en entornos controlados.
            </p>
          </section>

          <section>
            <h2>4. Uso ético</h2>
            <p>
              <strong>Importante:</strong> El conocimiento adquirido en nuestros cursos debe 
              utilizarse únicamente de forma ética y legal. No nos hacemos responsables del 
              uso indebido de las técnicas enseñadas.
            </p>
          </section>

          <section>
            <h2>5. Propiedad intelectual</h2>
            <p>
              Todo el contenido de este sitio es propiedad de CornerSec. No está permitida 
              la reproducción sin autorización.
            </p>
          </section>

          <section>
            <h2>6. Limitación de responsabilidad</h2>
            <p>
              CornerSec no se hace responsable de daños derivados del uso de la información 
              proporcionada. Los usuarios son responsables de utilizar el conocimiento de forma ética.
            </p>
          </section>

          <div className={styles.note}>
            <p>
              <strong>Nota:</strong> Estos son términos de ejemplo. Se recomienda consultar 
              con un abogado para crear términos completos y conforme a la legislación aplicable.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

