import './globals.css'

export const metadata = {
  title: 'Chanchal Chauhan - Full Stack Developer',
  description: 'Portfolio of a Full Stack Developer crafting elegant digital experiences',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
