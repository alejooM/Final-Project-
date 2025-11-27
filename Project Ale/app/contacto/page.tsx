'use client'

import { useState, FormEvent, ChangeEvent } from 'react'
import styles from './page.module.css'

// Nota: En producción, esto debería ser manejado por el backend
// Este es solo un placeholder para guardar en localStorage
const saveRequest = (data: any) => {
  try {
    const existing = localStorage.getItem('pentest_requests')
    const requests = existing ? JSON.parse(existing) : []
    requests.push({
      ...data,
      id: Date.now(),
      date: new Date().toISOString(),
    })
    localStorage.setItem('pentest_requests', JSON.stringify(requests))
  } catch (error) {
    console.error('Error saving request:', error)
  }
}

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    email: '',
    telefono: '',
    tipoServicio: '',
    alcance: '',
    autorizacion: false,
    terminos: false,
  })
  const [file, setFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    
    // Limpiar error del campo al escribir
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return

    // Validar tipo de archivo
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowedTypes.includes(selectedFile.type)) {
      setErrors(prev => ({
        ...prev,
        file: 'Solo se permiten archivos PDF o DOC/DOCX',
      }))
      return
    }

    // Validar tamaño (máx 5MB)
    if (selectedFile.size > 5 * 1024 * 1024) {
      setErrors(prev => ({
        ...prev,
        file: 'El archivo no debe superar 5MB',
      }))
      return
    }

    setFile(selectedFile)
    if (errors.file) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors.file
        return newErrors
      })
    }
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido'
    }

    if (!formData.empresa.trim()) {
      newErrors.empresa = 'La empresa es requerida'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no es válido'
    }

    if (!formData.tipoServicio) {
      newErrors.tipoServicio = 'Debes seleccionar un tipo de servicio'
    }

    if (!formData.alcance.trim()) {
      newErrors.alcance = 'Debes describir el alcance propuesto'
    }

    if (!formData.autorizacion) {
      newErrors.autorizacion = 'Debes confirmar que tienes autorización'
    }

    if (!formData.terminos) {
      newErrors.terminos = 'Debes aceptar los términos y condiciones'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!validate()) {
      return
    }

    setIsSubmitting(true)

    // Simular envío (en producción, esto iría al backend)
    setTimeout(() => {
      const requestData = {
        ...formData,
        fileName: file?.name || null,
      }
      
      // Guardar en localStorage (placeholder)
      saveRequest(requestData)
      
      setIsSubmitting(false)
      setShowModal(true)
      
      // Resetear formulario
      setFormData({
        nombre: '',
        empresa: '',
        email: '',
        telefono: '',
        tipoServicio: '',
        alcance: '',
        autorizacion: false,
        terminos: false,
      })
      setFile(null)
    }, 1000)
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Solicitar Pentest</h1>
        <p className={styles.subtitle}>
          Completa el formulario para solicitar un presupuesto. Todos los servicios requieren autorización expresa.
        </p>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className={styles.formGroup}>
            <label htmlFor="nombre">
              Nombre completo <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className={errors.nombre ? styles.inputError : ''}
              aria-invalid={!!errors.nombre}
              aria-describedby={errors.nombre ? 'nombre-error' : undefined}
            />
            {errors.nombre && (
              <span id="nombre-error" className={styles.error} role="alert">
                {errors.nombre}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="empresa">
              Empresa <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              id="empresa"
              name="empresa"
              value={formData.empresa}
              onChange={handleChange}
              className={errors.empresa ? styles.inputError : ''}
              aria-invalid={!!errors.empresa}
              aria-describedby={errors.empresa ? 'empresa-error' : undefined}
            />
            {errors.empresa && (
              <span id="empresa-error" className={styles.error} role="alert">
                {errors.empresa}
              </span>
            )}
          </div>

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
            />
            {errors.email && (
              <span id="email-error" className={styles.error} role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="telefono">Teléfono (opcional)</label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="tipoServicio">
              Tipo de servicio <span className={styles.required}>*</span>
            </label>
            <select
              id="tipoServicio"
              name="tipoServicio"
              value={formData.tipoServicio}
              onChange={handleChange}
              className={errors.tipoServicio ? styles.inputError : ''}
              aria-invalid={!!errors.tipoServicio}
              aria-describedby={errors.tipoServicio ? 'tipoServicio-error' : undefined}
            >
              <option value="">Selecciona un servicio</option>
              <option value="pentest-web">Pentest Web</option>
              <option value="pentest-infra">Pentest Infraestructura</option>
              <option value="auditoria">Auditoría de Seguridad</option>
              <option value="formacion">Formación</option>
              <option value="otro">Otro</option>
            </select>
            {errors.tipoServicio && (
              <span id="tipoServicio-error" className={styles.error} role="alert">
                {errors.tipoServicio}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="alcance">
              Alcance propuesto <span className={styles.required}>*</span>
            </label>
            <textarea
              id="alcance"
              name="alcance"
              value={formData.alcance}
              onChange={handleChange}
              rows={5}
              className={errors.alcance ? styles.inputError : ''}
              aria-invalid={!!errors.alcance}
              aria-describedby={errors.alcance ? 'alcance-error' : undefined}
              placeholder="Describe los sistemas, aplicaciones o infraestructura que deseas que sean evaluados..."
            />
            {errors.alcance && (
              <span id="alcance-error" className={styles.error} role="alert">
                {errors.alcance}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="file">
              Documento de autorización (PDF/DOC) - Opcional
            </label>
            <input
              type="file"
              id="file"
              name="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className={errors.file ? styles.inputError : ''}
              aria-invalid={!!errors.file}
              aria-describedby={errors.file ? 'file-error' : undefined}
            />
            {file && (
              <span className={styles.fileName}>
                Archivo seleccionado: {file.name}
              </span>
            )}
            {errors.file && (
              <span id="file-error" className={styles.error} role="alert">
                {errors.file}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="autorizacion"
                checked={formData.autorizacion}
                onChange={handleChange}
                className={errors.autorizacion ? styles.checkboxError : ''}
                aria-invalid={!!errors.autorizacion}
                aria-describedby={errors.autorizacion ? 'autorizacion-error' : undefined}
              />
              <span>
                Declaro que tengo autorización para solicitar pruebas sobre los sistemas indicados{' '}
                <span className={styles.required}>*</span>
              </span>
            </label>
            {errors.autorizacion && (
              <span id="autorizacion-error" className={styles.error} role="alert">
                {errors.autorizacion}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="terminos"
                checked={formData.terminos}
                onChange={handleChange}
                className={errors.terminos ? styles.checkboxError : ''}
                aria-invalid={!!errors.terminos}
                aria-describedby={errors.terminos ? 'terminos-error' : undefined}
              />
              <span>
                Acepto los{' '}
                <a href="/terminos" target="_blank" className={styles.link}>
                  Términos y Condiciones
                </a>{' '}
                <span className={styles.required}>*</span>
              </span>
            </label>
            {errors.terminos && (
              <span id="terminos-error" className={styles.error} role="alert">
                {errors.terminos}
              </span>
            )}
          </div>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Enviando...' : 'Enviar solicitud'}
          </button>
        </form>

        {showModal && (
          <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <button
                className={styles.modalClose}
                onClick={() => setShowModal(false)}
                aria-label="Cerrar"
              >
                ×
              </button>
              <h2>¡Solicitud enviada!</h2>
              <div className={styles.modalContent}>
                <h3>Próximos pasos:</h3>
                <ol>
                  <li>Revisaremos tu solicitud en un plazo de 24-48 horas</li>
                  <li>Te enviaremos un NDA para firmar</li>
                  <li>Definiremos el alcance y presupuesto</li>
                  <li>Tras el pago inicial, comenzaremos las pruebas autorizadas</li>
                  <li>Agendaremos una reunión de cierre para presentar resultados</li>
                </ol>
                <p className={styles.modalNote}>
                  Te contactaremos pronto al email proporcionado.
                </p>
              </div>
              <button
                className={styles.modalButton}
                onClick={() => setShowModal(false)}
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

