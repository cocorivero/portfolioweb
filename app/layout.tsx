import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import '@fontsource/manrope/200.css'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/700.css'
import '@fontsource/manrope/800.css'
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import './globals.css'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { LocaleProvider } from '@/i18n/locale-context'

export const metadata: Metadata = {
  title: ' Developer Portfolio',
  description: 'Building the Future with AI - Curating neural architectures and high-performance interfaces to define the next generation of digital experiences.',
  keywords: ['AI Developer', 'Portfolio', 'Machine Learning', 'Web Development', 'React', 'Next.js'],
  authors: [{ name: 'COCO' }],
  openGraph: {
    title: 'Developer Portfolio',
    description: 'Building the Future with AI - Intelligence Architect & Senior Developer',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export const viewport = {
  themeColor: '#131313',
  colorScheme: 'dark light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased selection:bg-primary-container selection:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <LocaleProvider>
            {children}
          </LocaleProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
