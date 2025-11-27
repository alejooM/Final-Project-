import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CornerSec — Formación y Servicios de Ethical Hacking',
  description: 'Cursos prácticos de ethical hacking, laboratorios controlados y servicios de pentesting autorizado. Aprende seguridad informática de forma ética y legal.',
  keywords: 'curso ethical hacking, pentesting autorizado, labs CTF, seguridad informática, formación ciberseguridad',
  openGraph: {
    title: 'CornerSec — Formación y Servicios de Ethical Hacking',
    description: 'Cursos prácticos de ethical hacking, laboratorios controlados y servicios de pentesting autorizado.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

