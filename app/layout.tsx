import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { QueryProvider } from "@/components/QueryProvider"
import { Layout } from "@/components/Layout"
import { Suspense } from "react"
import { Toaster } from "@/components/Toaster"

export const metadata: Metadata = {
  title: "Backoffice LifeGym",
  description: "Sistema de gerenciamento de produtos LifeGym",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <QueryProvider>
          <Suspense fallback={<div>Loading...</div>}>
            <Layout>{children}</Layout>
          </Suspense>
          <Toaster />
        </QueryProvider>
        <Analytics />
      </body>
    </html>
  )
}
