import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Adam Tri Wibowo — Pranata Komputer Ahli Pertama & Technopreneur",
  description:
    "Portofolio personal Adam Tri Wibowo, Pranata Komputer Ahli Pertama & Technopreneur yang membangun produk digital modern, scalable, dan berfokus pada pengalaman pengguna.",
  generator: "v0.app",
  keywords: [
    "Software Engineer",
    "Pranata Komputer",
    "Technopreneur",
    "Full Stack Developer",
    "Portofolio",
    "Personal Branding",
    "Indonesia",
  ],
  authors: [{ name: "Adam Tri Wibowo" }],
  openGraph: {
    title: "Adam Tri Wibowo — Pranata Komputer Ahli Pertama & Technopreneur",
    description:
      "Portofolio personal Adam Tri Wibowo, Pranata Komputer Ahli Pertama & Technopreneur yang membangun produk digital modern dan scalable.",
    type: "website",
    locale: "id_ID",
  },
}

export const viewport = {
  themeColor: "#0b1220",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${jetbrainsMono.variable} bg-background dark`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
