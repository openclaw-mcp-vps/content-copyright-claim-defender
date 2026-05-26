import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Copyright Claim Defender – Protect Your YouTube Channel",
  description: "Monitor your YouTube channel for false copyright claims and generate professional counter-claim documentation automatically."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a84c17fe-5936-4de1-aaaf-81cd8b2719b6"></script>
      </head>
      <body style={{ backgroundColor: "#0d1117", color: "#c9d1d9", fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
