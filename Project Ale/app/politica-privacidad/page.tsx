import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Política de Privacidad — CornerSec',
  description: 'Política de privacidad de CornerSec.',
}

export default function PoliticaPrivacidadPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Política de Privacidad</h1>
        <div className={styles.content}>
          <p><strong>Última actualización:</strong> Enero 2024</p>
          
          <section>
            <h2>1. Información que recopilamos</h2>
            <p>
              Recopilamos información que nos proporcionas directamente, como nombre, email, 
              empresa y datos de contacto cuando solicitas nuestros servicios.
            </p>
          </section>

          <section>
            <h2>2. Uso de la información</h2>
            <p>
              Utilizamos la información recopilada para proporcionar nuestros servicios, 
              comunicarnos contigo y mejorar nuestros servicios.
            </p>
          </section>

          <section>
            <h2>3. Protección de datos</h2>
            <p>
              Implementamos medidas de seguridad técnicas y organizativas para proteger 
              tus datos personales.
            </p>
          </section>

          <section>
            <h2>4. Cookies</h2>
            <p>
              Este sitio web puede utilizar cookies para mejorar la experiencia del usuario. 
              Puedes configurar tu navegador para rechazar cookies.
            </p>
          </section>

          <section>
            <h2>5. Contacto</h2>
            <p>
              Para cualquier pregunta sobre esta política de privacidad, contáctanos en: 
              contacto@cornersec.com
            </p>
          </section>

          <div className={styles.note}>
            <p>
              <strong>Nota:</strong> Esta es una política de privacidad de ejemplo. 
              Se recomienda consultar con un abogado especializado en protección de datos 
              para crear una política completa y conforme al RGPD y otras normativas aplicables.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

