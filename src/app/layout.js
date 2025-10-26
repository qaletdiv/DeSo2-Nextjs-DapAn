import "./globals.css"
import { Providers } from "./providers"

export const metadata = {
  title: "Personal Library",
  description: "Manage your personal collection of publications",
}

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
