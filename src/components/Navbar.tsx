import { Link, NavLink } from 'react-router-dom'
import { Braces, Code2 } from 'lucide-react'

const navLinks = [
  { to: '/visualizer', label: 'Algorithms' },
  { to: '/visualizer?category=datastructures', label: 'Data Structures' },
  { to: '/learn', label: 'Learn' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-base-700/80 bg-base-900/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-6">
        <Link to="/" className="focus-ring flex items-center gap-2 rounded-md">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
            <Braces size={18} strokeWidth={2.4} />
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-base-100">
            algo<span className="text-accent">viz</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `focus-ring rounded-md px-3 py-2 text-[13.5px] font-medium transition-colors ${
                  isActive ? 'text-base-100' : 'text-base-300 hover:text-base-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="focus-ring hidden items-center gap-1.5 rounded-md border border-base-600 px-3 py-1.5 text-[13px] font-medium text-base-200 transition-colors hover:border-base-500 hover:text-base-100 sm:flex"
          >
            <Code2 size={14} />
            GitHub
          </a>
          <Link
            to="/visualizer"
            className="focus-ring rounded-md bg-accent px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
          >
            Start Visualizing
          </Link>
        </div>
      </div>
    </header>
  )
}
