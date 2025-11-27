'use client'

import styles from './page.module.css'

export default function ContratoEjemploPage() {
  const handleDownload = () => {
    // Crear contenido del contrato
    const content = document.getElementById('contrato-content')?.innerText || ''
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'contrato-pentest-ejemplo.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Contrato de ejemplo</h1>
          <button onClick={handleDownload} className={styles.downloadButton}>
            Descargar PDF
          </button>
        </div>

        <div className={styles.warning}>
          <p>
            <strong>⚠️ Aviso legal:</strong> Este es un documento de ejemplo genérico. 
            Se recomienda encarecidamente consultar con un abogado especializado antes de 
            usar este contrato en un contexto real. Las leyes varían según la jurisdicción.
          </p>
        </div>

        <div id="contrato-content" className={styles.contract}>
          <h2>CONTRATO DE SERVICIOS DE PRUEBAS DE PENETRACIÓN</h2>
          
          <section>
            <h3>1. PARTES</h3>
            <p>
              <strong>Cliente:</strong> [Nombre de la empresa]<br />
              <strong>Proveedor:</strong> CornerSec<br />
              <strong>Fecha:</strong> [Fecha del contrato]
            </p>
          </section>

          <section>
            <h3>2. ALCANCE DEL SERVICIO</h3>
            <p>
              El Proveedor realizará pruebas de penetración autorizadas sobre los siguientes sistemas:
            </p>
            <ul>
              <li>[Lista de sistemas, aplicaciones o infraestructura a evaluar]</li>
              <li>[IPs o dominios específicos]</li>
              <li>[Rango de fechas para las pruebas]</li>
            </ul>
            <p>
              <strong>Métodos de prueba:</strong> [Descripción detallada de las técnicas que se utilizarán]
            </p>
          </section>

          <section>
            <h3>3. EXCLUSIONES</h3>
            <p>Quedan expresamente excluidos del alcance:</p>
            <ul>
              <li>Sistemas de producción críticos sin autorización expresa</li>
              <li>Ataques de denegación de servicio (DoS/DDoS)</li>
              <li>Pruebas físicas o de ingeniería social</li>
              <li>Cualquier actividad que pueda causar interrupción del servicio</li>
            </ul>
          </section>

          <section>
            <h3>4. AUTORIZACIÓN</h3>
            <p>
              El Cliente declara y garantiza que tiene autorización legal para solicitar 
              las pruebas de penetración sobre los sistemas indicados. El Cliente será 
              responsable de cualquier consecuencia legal derivada de la falta de autorización.
            </p>
          </section>

          <section>
            <h3>5. CONFIDENCIALIDAD</h3>
            <p>
              Ambas partes se comprometen a mantener la confidencialidad de toda la información 
              compartida durante la ejecución de este contrato. Se firmará un acuerdo de 
              confidencialidad (NDA) adicional.
            </p>
          </section>

          <section>
            <h3>6. ENTREGABLES</h3>
            <p>El Proveedor entregará:</p>
            <ul>
              <li>Informe detallado en formato PDF con las vulnerabilidades encontradas</li>
              <li>Recomendaciones de remediación priorizadas</li>
              <li>Reunión de cierre para presentar los hallazgos</li>
            </ul>
            <p><strong>Plazo de entrega:</strong> [X] días hábiles después de la finalización de las pruebas</p>
          </section>

          <section>
            <h3>7. RESPONSABILIDAD</h3>
            <p>
              El Proveedor realizará las pruebas de forma profesional y dentro del alcance definido. 
              Sin embargo, el Proveedor no se hace responsable de:
            </p>
            <ul>
              <li>Daños causados por vulnerabilidades preexistentes</li>
              <li>Interrupciones del servicio si no se siguen las recomendaciones</li>
              <li>Vulnerabilidades no detectadas debido a limitaciones del alcance</li>
            </ul>
          </section>

          <section>
            <h3>8. PAGO</h3>
            <p>
              <strong>Precio total:</strong> €[Cantidad]<br />
              <strong>Pago inicial (50%):</strong> €[Cantidad] - Al firmar el contrato<br />
              <strong>Pago final (50%):</strong> €[Cantidad] - Al entregar el informe
            </p>
          </section>

          <section>
            <h3>9. DURACIÓN</h3>
            <p>
              Este contrato tendrá una duración de [X] días, comenzando el [Fecha de inicio] 
              y finalizando el [Fecha de fin].
            </p>
          </section>

          <section>
            <h3>10. FIRMAS</h3>
            <div className={styles.signatures}>
              <div>
                <p><strong>Cliente:</strong></p>
                <p>Nombre: _______________________</p>
                <p>Firma: _______________________</p>
                <p>Fecha: _______________________</p>
              </div>
              <div>
                <p><strong>Proveedor (CornerSec):</strong></p>
                <p>Nombre: _______________________</p>
                <p>Firma: _______________________</p>
                <p>Fecha: _______________________</p>
              </div>
            </div>
          </section>

          <section className={styles.legalNote}>
            <p>
              <strong>Nota final:</strong> Este contrato debe ser revisado por un abogado antes de su uso. 
              Las leyes sobre pruebas de penetración varían según el país y la jurisdicción. 
              Asegúrate de cumplir con todas las normativas aplicables.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

