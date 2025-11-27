import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contrato de ejemplo — CornerSec',
  description: 'Plantilla de contrato para servicios de pentesting autorizado.',
}

export default function ContratoEjemploLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

