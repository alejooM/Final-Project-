'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import styles from './page.module.css'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)

  useEffect(() => {
    // TODO: En producción, verificar token de autenticación con el backend
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/login')
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('user')
    router.push('/')
  }

  if (!user) {
    return <div className={styles.loading}>Cargando...</div>
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Dashboard</h1>
          <button onClick={handleLogout} className={styles.logoutButton}>
            Cerrar sesión
          </button>
        </div>

        <div className={styles.welcome}>
          <p>Bienvenido, <strong>{user.email}</strong></p>
        </div>

        <div className={styles.sections}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cursos comprados</h2>
            <div className={styles.courseList}>
              <div className={styles.emptyState}>
                <p>No tienes cursos comprados aún.</p>
                <Link href="/cursos" className={styles.link}>
                  Explorar cursos →
                </Link>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Solicitudes de pentest</h2>
            <div className={styles.requestList}>
              {/* TODO: En producción, cargar desde el backend */}
              {(() => {
                try {
                  const requests = JSON.parse(localStorage.getItem('pentest_requests') || '[]')
                  if (requests.length === 0) {
                    return (
                      <div className={styles.emptyState}>
                        <p>No tienes solicitudes de pentest.</p>
                        <Link href="/contacto" className={styles.link}>
                          Solicitar un pentest →
                        </Link>
                      </div>
                    )
                  }
                  return requests.map((req: any) => (
                    <div key={req.id} className={styles.requestCard}>
                      <div className={styles.requestHeader}>
                        <h3>{req.tipoServicio}</h3>
                        <span className={styles.status}>Pendiente</span>
                      </div>
                      <p className={styles.requestDate}>
                        Fecha: {new Date(req.date).toLocaleDateString('es-ES')}
                      </p>
                      <p className={styles.requestScope}>
                        Alcance: {req.alcance.substring(0, 100)}...
                      </p>
                    </div>
                  ))
                } catch {
                  return (
                    <div className={styles.emptyState}>
                      <p>No tienes solicitudes de pentest.</p>
                      <Link href="/contacto" className={styles.link}>
                        Solicitar un pentest →
                      </Link>
                    </div>
                  )
                }
              })()}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Facturas</h2>
            <div className={styles.invoiceList}>
              <div className={styles.emptyState}>
                <p>No tienes facturas disponibles.</p>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Configuración de perfil</h2>
            <div className={styles.profileSettings}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h3>Autenticación de dos factores (2FA)</h3>
                  <p>Añade una capa extra de seguridad a tu cuenta</p>
                </div>
                <label className={styles.toggle}>
                  <input
                    type="checkbox"
                    checked={twoFactorEnabled}
                    onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                  />
                  <span className={styles.toggleSlider}></span>
                </label>
              </div>
              {twoFactorEnabled && (
                <div className={styles.twoFactorNote}>
                  <p>
                    <strong>Nota:</strong> En producción, esto activaría la configuración de 2FA 
                    mediante TOTP (Google Authenticator, Authy, etc.) o SMS.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

