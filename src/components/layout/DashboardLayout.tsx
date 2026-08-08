import { NavLink, Outlet, Link } from "react-router-dom"
import {
  LayoutDashboard, Home, Users, MessageSquare,
  Settings, PlusCircle, List, LogOut
} from "lucide-react"
import { cn } from "@/lib/utils"
import { initialClientRequests } from "@/data/mockData"

const navItems = [
  { label: "Vue d'ensemble", to: "/dashboard", icon: LayoutDashboard, end: true },
  { label: "Propriétés", to: "/dashboard/properties", icon: List },
  { label: "Ajouter un bien", to: "/dashboard/properties/add", icon: PlusCircle },
  { label: "Demandes clients", to: "/dashboard/requests", icon: Users },
  { label: "Messages", to: "/dashboard/messages", icon: MessageSquare },
  { label: "Paramètres", to: "/dashboard/settings", icon: Settings },
]

export function DashboardLayout() {
  const pendingRequests = initialClientRequests.filter(req => req.status === "En attente").length;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-xl leading-none">P</span>
            </div>
            <span className="font-serif font-semibold text-white text-sm">L'Agence Premium</span>
          </Link>
          <p className="text-xs text-slate-500 mt-2">Espace Administration</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                )
              }
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {item.label}
              </div>
              {item.label === "Demandes clients" && pendingRequests > 0 && (
                <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {pendingRequests}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
          >
            <Home className="w-4 h-4" />
            Voir le site
          </Link>
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800 hover:text-white transition-all w-full mt-1">
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen overflow-auto">
        <header className="bg-white border-b border-border px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div>
            <p className="text-sm text-muted-foreground">Bienvenue,</p>
            <p className="font-semibold text-slate-900">Youssef El Amrani</p>
          </div>
          <div className="flex items-center gap-3">
            <img src={`${import.meta.env.BASE_URL}images/agents/agent-1.jpg`} alt="Admin" className="w-9 h-9 rounded-full object-cover border-2 border-border" />
          </div>
        </header>

        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
