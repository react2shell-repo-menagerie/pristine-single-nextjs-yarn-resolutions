import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 Test App (Yarn resolutions)',
  description: 'Test application for scanner Yarn resolutions coverage',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
