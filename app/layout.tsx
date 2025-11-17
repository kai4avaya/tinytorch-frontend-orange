import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "TinyTorch Leaderboard",
  description: "Track your journey through ML systems engineering",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
