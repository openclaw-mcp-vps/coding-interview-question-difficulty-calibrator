import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Interview Difficulty Calibrator — Calibrate Coding Interview Questions',
  description: 'AI-powered tool to analyze coding interview question difficulty and track candidate pass rates. Built for engineering hiring managers and recruiters.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c3a55717-8a22-4112-8a3e-eb031c2e3c16"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
