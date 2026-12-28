import type { Metadata } from 'next'
import { Providers } from '@/modules/app/providers'
import { ThemeScript } from '@/modules/app/theme-script'
import { siteUrl } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: '__PROJECT_NAME__', template: '%s | __PROJECT_NAME__' },
  description: '__PROJECT_NAME__ web app',
  // './' resolves to each page's own address.
  alternates: { canonical: './' },
  openGraph: { type: 'website', siteName: '__PROJECT_NAME__', url: './' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // ThemeScript adds the `dark` class before React hydrates.
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
