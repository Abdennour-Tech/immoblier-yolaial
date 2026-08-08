import { motion } from "framer-motion"
import { agents } from "@/data/mockData"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Award, Users, Home, TrendingUp, Phone, Mail } from "lucide-react"

const stats = [
  { icon: <Home className="w-6 h-6" />, value: "500+", label: "Biens vendus" },
  { icon: <Users className="w-6 h-6" />, value: "800+", label: "Clients satisfaits" },
  { icon: <Award className="w-6 h-6" />, value: "15 ans", label: "D'expérience" },
  { icon: <TrendingUp className="w-6 h-6" />, value: "#1", label: "Agence de luxe au Maroc" },
]

export function About() {
  return (
    <div>
      {/* Hero */}
      <div className="relative bg-slate-900 py-28 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/home-interior.jpg)` }} />
        <div className="container relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-serif text-white mb-4">
            L'Agence Premium
          </motion.h1>
          <p className="text-slate-300 text-xl max-w-2xl mx-auto">
            Depuis 2009, l'immobilier de prestige au cœur du Maroc.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-primary/5 border-y border-primary/10">
        <div className="container py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center text-center gap-2">
                <div className="text-primary mb-1">{s.icon}</div>
                <span className="text-3xl font-serif font-semibold text-slate-900">{s.value}</span>
                <span className="text-sm text-muted-foreground">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="container py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-6">Notre Histoire</h2>
            <div className="w-16 h-1 bg-primary mb-8" />
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
              <p>
                Fondée en 2009 à Casablanca par Youssef El Amrani, L'Agence Premium est née d'une vision simple : offrir une expérience immobilière réellement sur-mesure, à l'image des standards internationaux des plus grandes maisons de renom.
              </p>
              <p>
                En quinze ans, nous avons constitué un portefeuille d'exception couvrant les villes les plus prisées du Royaume — Casablanca, Marrakech, Rabat, Tanger — et avons accompagné des centaines de familles, investisseurs et entreprises dans leurs projets les plus ambitieux.
              </p>
              <p>
                Notre philosophie reste inchangée : discrétion, excellence, et résultats.
              </p>
            </div>
          </div>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img src={`${import.meta.env.BASE_URL}images/properties/p24.jpg`} alt="Notre agence" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="bg-slate-50 py-24">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">Notre Équipe</h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-6" />
            <p className="text-slate-600 max-w-xl mx-auto text-lg">Des professionnels passionnés à votre service.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
            {agents.map((agent, i) => (
              <motion.div key={agent.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                <div className="relative h-72 overflow-hidden">
                  <img src={agent.image} alt={agent.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-serif text-slate-900 mb-1">{agent.name}</h3>
                  <p className="text-primary text-sm font-medium mb-4">{agent.role}</p>
                  <div className="flex flex-col gap-2 text-sm text-slate-500">
                    <a href={`tel:${agent.phone}`} className="flex items-center justify-center gap-2 hover:text-primary transition-colors">
                      <Phone className="w-3.5 h-3.5" /> {agent.phone}
                    </a>
                    <a href={`mailto:${agent.email}`} className="flex items-center justify-center gap-2 hover:text-primary transition-colors">
                      <Mail className="w-3.5 h-3.5" /> {agent.email}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-slate-900 py-20 text-center">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Prêt à trouver votre bien idéal ?</h2>
          <p className="text-slate-300 mb-8 text-lg">Nos experts sont disponibles 7j/7 pour vous accompagner.</p>
          <Link to="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-10">
              Nous contacter
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
