'use client'

import { useState, FormEvent, ChangeEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    const newErrors: Record<string, string> = {}
    
    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no es válido'
    }
    
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida'
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)

    // TODO: En producción, esto debe conectarse al backend
    // Las contraseñas deben hashearse con bcrypt o Argon2
    // Nunca almacenar contraseñas en texto plano
    
    // Simular login (placeholder)
    setTimeout(() => {
      // En producción: verificar credenciales con el backend
      // Si son válidas, guardar token y redirigir
      localStorage.setItem('user', JSON.stringify({ email: formData.email }))
      setIsSubmitting(false)
      router.push('/dashboard')
    }, 1000)
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.loginBox}>
          <h1 className={styles.title}>Iniciar sesión</h1>
          <p className={styles.subtitle}>
            Accede a tu área privada para gestionar tus cursos y solicitudes
          </p>

          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <div className={styles.formGroup}>
              <label htmlFor="email">
                Email <span className={styles.required}>*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? styles.inputError : ''}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                autoComplete="email"
              />
              {errors.email && (
                <span id="email-error" className={styles.error} role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password">
                Contraseña <span className={styles.required}>*</span>
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? styles.inputError : ''}
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'password-error' : undefined}
                autoComplete="current-password"
              />
              {errors.password && (
                <span id="password-error" className={styles.error} role="alert">
                  {errors.password}
                </span>
              )}
            </div>

            <div className={styles.formGroup}>
              <Link href="/recuperar-password" className={styles.forgotLink}>
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </button>
          </form>

          <div className={styles.registerBox}>
            <p>
              ¿No tienes cuenta?{' '}
              <Link href="/registro" className={styles.registerLink}>
                Regístrate aquí
              </Link>
            </p>
          </div>

          <div className={styles.note}>
            <p>
              <strong>Nota de seguridad:</strong> En producción, las contraseñas se hashean 
              usando bcrypt o Argon2. Nunca se almacenan en texto plano.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

