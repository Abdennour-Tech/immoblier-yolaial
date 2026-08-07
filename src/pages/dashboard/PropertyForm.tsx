import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { properties } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Save } from "lucide-react"
import { Link } from "react-router-dom"

export function PropertyForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const existing = properties.find(p => p.id === Number(id))

  const [form, setForm] = useState({
    title: existing?.title || "",
    category: existing?.category || "Appartement",
    type: existing?.type || "A Vendre",
    price: existing?.price || "",
    city: existing?.city || "",
    address: existing?.address || "",
    surface: existing?.surface || "",
    bedrooms: existing?.bedrooms || "",
    bathrooms: existing?.bathrooms || "",
    description: existing?.description || "",
    features: existing?.features.join(", ") || "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate("/dashboard/properties")
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-4">
        <Link to="/dashboard/properties">
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-serif text-slate-900">
            {existing ? "Modifier le bien" : "Ajouter un nouveau bien"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {existing ? `Édition : ${existing.title}` : "Remplissez les informations ci-dessous"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-border p-6 shadow-sm space-y-5">
          <h2 className="font-medium text-slate-800">Informations générales</h2>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Titre de l'annonce *</label>
            <Input name="title" value={form.title} onChange={handleChange} placeholder="Ex: Villa contemporaine avec piscine" required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Catégorie *</label>
              <select name="category" value={form.category} onChange={handleChange} required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                {["Appartement", "Maison", "Villa", "Studio", "Bureau", "Espace Commercial", "Terrain"].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Type *</label>
              <select name="type" value={form.type} onChange={handleChange} required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="A Vendre">À Vendre</option>
                <option value="A Louer">À Louer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Prix (DH) *</label>
              <Input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Ex: 2500000" required />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border p-6 shadow-sm space-y-5">
          <h2 className="font-medium text-slate-800">Localisation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Ville *</label>
              <Input name="city" value={form.city} onChange={handleChange} placeholder="Ex: Casablanca" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Adresse complète *</label>
              <Input name="address" value={form.address} onChange={handleChange} placeholder="Ex: Bd Anfa, Gauthier" required />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border p-6 shadow-sm space-y-5">
          <h2 className="font-medium text-slate-800">Caractéristiques</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Surface (m²) *</label>
              <Input name="surface" type="number" value={form.surface} onChange={handleChange} placeholder="Ex: 120" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Chambres</label>
              <Input name="bedrooms" type="number" value={form.bedrooms} onChange={handleChange} placeholder="Ex: 3" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Salles de bain</label>
              <Input name="bathrooms" type="number" value={form.bathrooms} onChange={handleChange} placeholder="Ex: 2" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border p-6 shadow-sm space-y-5">
          <h2 className="font-medium text-slate-800">Description & équipements</h2>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Description *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={4}
              placeholder="Décrivez ce bien en détail..."
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Équipements (séparés par des virgules)</label>
            <Input name="features" value={form.features} onChange={handleChange} placeholder="Ex: Piscine, Balcon, Parking" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button type="submit" size="lg" className="bg-slate-900 hover:bg-slate-800 text-white gap-2">
            <Save className="w-4 h-4" />
            {existing ? "Enregistrer les modifications" : "Publier le bien"}
          </Button>
          <Link to="/dashboard/properties">
            <Button type="button" variant="outline" size="lg">Annuler</Button>
          </Link>
        </div>
      </form>
    </div>
  )
}
