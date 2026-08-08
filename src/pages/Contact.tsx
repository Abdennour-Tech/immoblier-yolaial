import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Phone, Mail, Clock, Check } from "lucide-react"

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" })
  const [sent, setSent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div>
      {/* Hero */}
      <div className="relative bg-slate-900 py-28 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/properties/p13.jpg)` }} />
        <div className="container relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-serif text-white mb-4">
            Nous Contacter
          </motion.h1>
          <p className="text-slate-300 text-xl">Notre équipe est à votre écoute pour tout projet.</p>
        </div>
      </div>

      <div className="container py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-serif text-slate-900 mb-2">L'Agence Premium</h2>
              <div className="w-12 h-1 bg-primary mb-6" />
            </div>
            {[
              { icon: <MapPin className="w-5 h-5" />, title: "Adresse", lines: ["Bd Moulay Youssef, Gauthier", "Casablanca 20060, Maroc"] },
              { icon: <Phone className="w-5 h-5" />, title: "Téléphone", lines: ["+212 5 22 00 00 00", "+212 6 00 00 00 01"] },
              { icon: <Mail className="w-5 h-5" />, title: "Email", lines: ["contact@agencepremium.ma", "vente@agencepremium.ma"] },
              { icon: <Clock className="w-5 h-5" />, title: "Horaires", lines: ["Lun–Ven : 9h – 18h", "Sam : 10h – 14h"] },
            ].map((info, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                  {info.icon}
                </div>
                <div>
                  <p className="font-medium text-slate-900 mb-1">{info.title}</p>
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-slate-500 text-sm">{line}</p>
                  ))}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="w-full h-48 rounded-xl bg-slate-100 border border-border flex items-center justify-center text-muted-foreground text-sm">
              <div className="text-center">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                <p>Casablanca, Gauthier</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
              <h2 className="text-2xl font-serif text-slate-900 mb-6">Envoyez-nous un message</h2>
              {sent ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-serif text-slate-900 mb-2">Message envoyé !</h3>
                  <p className="text-slate-500">Nous vous répondrons dans les plus brefs délais.</p>
                  <Button variant="outline" className="mt-6" onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }) }}>
                    Envoyer un autre message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Nom complet *</label>
                      <Input name="name" placeholder="Votre nom" value={form.name} onChange={handleChange} required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Email *</label>
                      <Input name="email" type="email" placeholder="votre@email.com" value={form.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Téléphone</label>
                      <Input name="phone" type="tel" placeholder="+212 6..." value={form.phone} onChange={handleChange} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Sujet *</label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Choisir un sujet</option>
                        <option value="achat">Projet d'achat</option>
                        <option value="location">Projet de location</option>
                        <option value="vente">Vendre un bien</option>
                        <option value="estimation">Demande d'estimation</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Message *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Décrivez votre projet..."
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-slate-900 hover:bg-slate-800 text-white">
                    Envoyer le message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
