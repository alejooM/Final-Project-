import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <h3>CornerSec</h3>
            <p>
              Formación y servicios de seguridad informática. Solo realizamos pruebas con autorización expresa.
            </p>
          </div>
          
          <div className={styles.links}>
            <h4>Enlaces</h4>
            <ul>
              <li><Link href="/cursos">Cursos</Link></li>
              <li><Link href="/servicios">Servicios</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/politica-privacidad">Política de privacidad</Link></li>
              <li><Link href="/aviso-legal">Aviso legal</Link></li>
            </ul>
          </div>
          
          <div className={styles.contact}>
            <h4>Contacto</h4>
            <ul>
              <li>
                <a href="mailto:contacto@cornersec.com" aria-label="Email">
                  contacto@cornersec.com
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/company/cornersec" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://t.me/cornersec" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className={styles.legal}>
          <p>
            No realizamos actividades ilegales. Todos los servicios se realizan con contrato y alcance definido.
          </p>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} CornerSec. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

