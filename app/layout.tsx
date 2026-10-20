import type { Metadata } from 'next'
import { Archivo_Black, Archivo } from 'next/font/google'
import './globals.css'

const archivoBlack = Archivo_Black({
  variable: '--font-archivo-black',
  subsets: ['latin'],
  weight: '400',
})

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const title = 'Kizuno: eventos e ingressos com os amigos'
const description =
  'Encontre eventos perto de você, garanta seus ingressos e guarde tudo em um só lugar. Entre com QR e veja quais amigos vão.'

export const metadata: Metadata = {
  metadataBase: new URL('https://kizuno.com.br'),
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'pt_BR',
  },
  itunes: {
    appId: '6763455604',
  },
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
    shortcut: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${archivoBlack.variable} ${archivo.variable} h-full antialiased`} style={{ colorScheme: 'dark' }}>
      <body className="min-h-full font-[family-name:var(--font-archivo)]">{children}</body>
    </html>
  )
}
