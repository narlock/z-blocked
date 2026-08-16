import './globals.css'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Z-Blocked',
    template: '%s | Z-Blocked',
  },
  description: 'Z-Blocked — Competitive Counter-Strike.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white antialiased">
        {/* Navigation */}
        <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-black/90 backdrop-blur-md">
          <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-8">

            {/* Logo */}
            <Link
  href="/"
  className="group flex items-center"
>
  <img
    src="/icons/z-blocked.png"
    alt="Z-Blocked"
    className="h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-80"
  />
</Link>

            {/* Navigation */}
            <nav className="hidden items-center gap-8 md:flex">
              <Link
                href="/"
                className="nav-link"
              >
                Home
              </Link>

              <Link
                href="/team"
                className="nav-link"
              >
                Team
              </Link>

              <Link
                href="/matches"
                className="nav-link"
              >
                Matches
              </Link>

              <Link
                href="/stats"
                className="nav-link"
              >
                Stats
              </Link>
            </nav>

            {/* Right side */}
            <div className="hidden md:block">
              <Link
                href="/team"
                className="border border-red-600 bg-red-600 px-5 py-2 text-sm font-bold uppercase tracking-wider transition-all hover:bg-red-500 hover:border-red-500"
              >
                Our Team
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="flex h-10 w-10 items-center justify-center border border-zinc-700 text-zinc-300 md:hidden"
              aria-label="Open navigation"
            >
              <span className="text-xl">☰</span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <div className="min-h-[calc(100vh-73px)]">
          {children}
        </div>

        {/* Footer */}
        <footer className="border-t border-zinc-800 bg-zinc-950">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <span className="font-bold tracking-wider text-zinc-300">
                Z-BLOCKED
              </span>
              <span className="ml-3">
                Competitive Counter-Strike
              </span>
            </div>

            <div className="flex gap-6">
              <Link
                href="/team"
                className="transition-colors hover:text-white"
              >
                Team
              </Link>

              <Link
                href="/matches"
                className="transition-colors hover:text-white"
              >
                Matches
              </Link>

              <Link
                href="/leagues"
                className="transition-colors hover:text-white"
              >
                Leagues
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}