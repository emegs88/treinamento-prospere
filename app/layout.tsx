import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Treinamento Prospere Consórcios',
  description: 'Plataforma interativa de treinamento para representantes da Prospere Consórcios',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
