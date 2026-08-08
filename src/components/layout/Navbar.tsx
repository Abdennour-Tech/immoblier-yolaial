import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown, Phone } from "lucide-react"
import { cn } from "@/lib/utils"
import { TYPE_CONFIGS } from "@/hooks/usePropertiesByType"

const navLinks = [
  { to: "/", label: "Accueil", end: true },
  { to: "/buy", label: "Acheter" },
  { to: "/rent", label: "Louer" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "L'Agence" },
  { to: "/contact", label: "Contact" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}images/yolaila.png`} alt="YOLAILA" className="h-[80px] w-auto object-contain scale-125 ml-2" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex gap-7 items-center">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium transition-colors relative",
                  isActive
                    ? "text-slate-900 after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-0.5 after:bg-primary"
                    : "text-slate-500 hover:text-slate-900"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* Sous-menu Types de biens */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
              Types
              <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 hidden group-hover:block z-50">
              <div className="bg-white rounded-xl shadow-lg border border-border py-2 min-w-[180px]">
                {TYPE_CONFIGS.map((tc) => (
                  <Link
                    key={tc.slug}
                    to={`/type/${tc.slug}`}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors"
                  >
                    <span>{tc.emoji}</span>
                    {tc.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* Desktop right actions */}
        <div className="hidden lg:flex items-center gap-4 text-slate-700">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <div className="w-px h-5 bg-slate-200 mx-1"></div>
          <a href="tel:+212600000000" className="flex items-center gap-2 hover:text-primary transition-colors font-medium text-sm">
            <Phone className="w-4 h-4" />
            +212 6 00 00 00 00
          </a>
        </div>

        {/* Mobile menu toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-border px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                cn(
                  "block px-3 py-2 rounded-md text-sm font-medium",
                  isActive ? "bg-primary/10 text-primary" : "text-slate-700 hover:bg-slate-50"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-4 pb-2 border-t border-border flex items-center justify-center gap-6 text-slate-700">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="tel:+212600000000" className="hover:text-primary transition-colors">
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
