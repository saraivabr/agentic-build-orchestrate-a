import React from "react"
import type { Metadata } from 'next'
import { IBM_Plex_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-brand",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Secretária Comercial IA para Clínicas | WhatsApp até o Agendamento | SECRETAR.IA',
  description: 'Transforme mais conversas no WhatsApp em consultas agendadas com uma Secretária Comercial IA integrada ao Google Calendar.',
  keywords: ['secretária IA', 'WhatsApp para clínicas', 'agendamento de consultas', 'Google Calendar', 'atendimento para clínicas'],
  authors: [{ name: 'SECRETAR.IA' }],
  openGraph: {
    title: 'SECRETAR.IA — Do WhatsApp à consulta agendada',
    description: 'Atendimento, condução, follow-up e agendamento para clínicas em uma única operação.',
    type: 'website',
    url: 'https://secretar.ia.br',
    siteName: 'SECRETAR.IA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SECRETAR.IA — Mais consultas agendadas',
    description: 'Transforme mais conversas no WhatsApp em oportunidades de consulta agendada.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${ibmPlexSans.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
