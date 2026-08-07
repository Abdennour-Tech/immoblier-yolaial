import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Check } from "lucide-react"

export function DashboardSettings() {
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    agencyName: "L'Agence Premium",
    tagline: "L'Excellence Immobilière au Maroc",
    email: "contact@agencepremium.ma",
    phone: "+212 5 22 00 00 00",
    address: "Bd Moulay Youssef, Gauthier, Casablanca",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-serif text-slate-900">Paramètres</h1>
        <p className="text-sm text-muted-foreground mt-1">Configurez les informations générales de l'agence.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-border p-6 shadow-sm space-y-5">
          <h2 className="font-medium text-slate-800">Identité de l'agence</h2>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Nom de l'agence</label>
            <Input name="agencyName" value={form.agencyName} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Slogan</label>
            <Input name="tagline" value={form.tagline} onChange={handleChange} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border p-6 shadow-sm space-y-5">
          <h2 className="font-medium text-slate-800">Coordonnées</h2>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Email principal</label>
            <Input name="email" type="email" value={form.email} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Téléphone</label>
            <Input name="phone" value={form.phone} onChange={handleChange} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Adresse complète</label>
            <Input name="address" value={form.address} onChange={handleChange} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border p-6 shadow-sm space-y-5">
          <h2 className="font-medium text-slate-800">Réseaux sociaux</h2>
          {["facebook", "instagram", "linkedin"].map(net => (
            <div key={net}>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 capitalize">{net}</label>
              <Input name={net} value={form[net as keyof typeof form]} onChange={handleChange} placeholder={`https://${net}.com/...`} />
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button type="submit" size="lg" className="bg-slate-900 hover:bg-slate-800 text-white gap-2">
            {saved ? <><Check className="w-4 h-4" /> Enregistré !</> : "Sauvegarder les modifications"}
          </Button>
        </div>
      </form>
    </div>
  )
}
