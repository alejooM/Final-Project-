'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './MatrixBackground.module.css'

interface MatrixBackgroundProps {
  enabled: boolean
  onToggle: () => void
}

export default function MatrixBackground({ enabled, onToggle }: MatrixBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    if (!enabled || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Configurar tamaño del canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Caracteres para el efecto matrix
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'
    const fontSize = 14
    const columns = canvas.width / fontSize
    const drops: number[] = []

    // Inicializar drops
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100
    }

    const draw = () => {
      // Fondo semi-transparente para efecto de rastro
      ctx.fillStyle = 'rgba(11, 11, 11, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Color verde terminal
      ctx.fillStyle = '#00ff7f'
      ctx.font = `${fontSize}px monospace`

      // Dibujar caracteres
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)]
        const x = i * fontSize
        const y = drops[i] * fontSize

        ctx.fillText(text, x, y)

        // Resetear drop si llega al final
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }

        drops[i]++
      }
    }

    const animate = () => {
      draw()
      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [enabled])

  return (
    <>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        style={{ display: enabled ? 'block' : 'none' }}
        aria-hidden="true"
      />
      <button
        onClick={onToggle}
        className={styles.toggle}
        aria-label={enabled ? 'Desactivar efecto matrix' : 'Activar efecto matrix'}
      >
        {enabled ? 'Matrix: ON' : 'Matrix: OFF'}
      </button>
    </>
  )
}

