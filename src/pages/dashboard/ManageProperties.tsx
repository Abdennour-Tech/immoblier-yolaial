import { useState } from "react"
import { properties } from "@/data/mockData"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PlusCircle, Search, Pencil, Trash2, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function ManageProperties() {
  const [search, setSearch] = useState("")
  const [list, setList] = useState(properties)

  const filtered = list.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.city.toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = (id: number) => {
    if (window.confirm("Supprimer ce bien ?")) {
      setList(prev => prev.filter(p => p.id !== id))
    }
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(price) + " DH"

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900">Gestion des propriétés</h1>
          <p className="text-sm text-muted-foreground mt-1">{filtered.length} bien(s) trouvé(s)</p>
        </div>
        <Link to="/dashboard/properties/add">
          <Button className="bg-slate-900 hover:bg-slate-800 text-white gap-2">
            <PlusCircle className="w-4 h-4" />
            Ajouter un bien
          </Button>
        </Link>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Rechercher par titre ou ville..."
          className="pl-10"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Bien</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Ville</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Type</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Prix</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Statut</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(prop => (
                <tr key={prop.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={prop.images[0]} alt={prop.title} className="w-10 h-8 rounded object-cover flex-shrink-0" />
                      <span className="font-medium text-slate-800 max-w-[200px] truncate">{prop.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500 hidden md:table-cell">{prop.city}</td>
                  <td className="px-4 py-3 text-slate-500 hidden lg:table-cell">{prop.category}</td>
                  <td className="px-4 py-3 font-medium text-slate-800 whitespace-nowrap">{formatPrice(prop.price)}</td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <Badge variant="secondary" className={prop.type === "A Vendre" ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"}>
                      {prop.type}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/property/${prop.id}`} target="_blank">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-800">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Link to={`/dashboard/properties/edit/${prop.id}`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-primary">
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-red-500" onClick={() => handleDelete(prop.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
