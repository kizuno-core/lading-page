import type { Metadata } from 'next'
import { Archivo_Black, Archivo } from 'next/font/google'
import './globals.css'
import { Analytics } from '@/components/analytics/Analytics'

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

const title = 'Kizuno: venda mais na mesma noite'
const description =
  'Para pub, bar e casa com evento: o bar vende sem fila, a porta anda sem lista e quem veio volta na próxima. Sem mensalidade, você só paga quando vende.'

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
      <body className="min-h-full font-[family-name:var(--font-archivo)]">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
