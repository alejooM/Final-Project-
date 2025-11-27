import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Aviso Legal — CornerSec',
  description: 'Aviso legal de CornerSec.',
}

export default function AvisoLegalPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Aviso Legal</h1>
        <div className={styles.content}>
          <section>
            <h2>1. Datos identificativos</h2>
            <p>
              <strong>Denominación social:</strong> CornerSec<br />
              <strong>Email:</strong> contacto@cornersec.com
            </p>
          </section>

          <section>
            <h2>2. Objeto y condiciones generales de uso</h2>
            <p>
              Este sitio web tiene carácter informativo y comercial. El acceso y uso de este 
              sitio web implica la aceptación de las condiciones de uso establecidas.
            </p>
          </section>

          <section>
            <h2>3. Servicios ofrecidos</h2>
            <p>
              CornerSec ofrece servicios de formación en ethical hacking y servicios de 
              pruebas de penetración autorizadas. Todos los servicios se realizan con 
              contrato y autorización expresa.
            </p>
          </section>

          <section>
            <h2>4. Limitación de responsabilidad</h2>
            <p>
              CornerSec no se hace responsable del uso indebido de la información o técnicas 
              aprendidas en nuestros cursos. Los usuarios son responsables de utilizar el 
              conocimiento adquirido de forma ética y legal.
            </p>
          </section>

          <section>
            <h2>5. Propiedad intelectual</h2>
            <p>
              Todo el contenido de este sitio web, incluyendo textos, imágenes, logotipos y 
              diseño, es propiedad de CornerSec y está protegido por derechos de autor.
            </p>
          </section>

          <section>
            <h2>6. Uso ético y legal</h2>
            <p>
              <strong>Importante:</strong> CornerSec no realiza actividades ilegales. Todos 
              los servicios de pentesting se realizan con autorización expresa y contrato. 
              No nos hacemos responsables del uso indebido de las técnicas enseñadas.
            </p>
          </section>

          <div className={styles.note}>
            <p>
              <strong>Nota:</strong> Este es un aviso legal de ejemplo. Se recomienda consultar 
              con un abogado para crear un aviso legal completo y conforme a la legislación aplicable.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

