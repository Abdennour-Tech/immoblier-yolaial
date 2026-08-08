import { motion } from "framer-motion"
import { Search, Key, TrendingUp, Briefcase, CheckCircle, Star } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: <Search className="w-8 h-8" />,
    title: "Recherche Sur-Mesure",
    description: "Notre équipe analyse vos besoins et sélectionne pour vous les biens correspondant précisément à votre projet, y compris des offres hors marché."
  },
  {
    icon: <Key className="w-8 h-8" />,
    title: "Vente & Acquisition",
    description: "Nous gérons l'ensemble du processus de transaction : estimation, négociation, due diligence juridique et accompagnement jusqu'à la signature chez le notaire."
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Conseil en Investissement",
    description: "Nos experts vous orientent sur les meilleures opportunités d'investissement immobilier au Maroc, avec une analyse détaillée des rendements locatifs."
  },
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: "Gestion Locative Premium",
    description: "Confiez-nous votre patrimoine. Nous assurons la mise en location, la gestion des locataires, l'entretien et la comptabilité locative."
  },
  {
    icon: <Star className="w-8 h-8" />,
    title: "Home Staging & Valorisation",
    description: "Avant la mise en vente, nos partenaires designers subliment votre bien pour en maximiser la valeur et réduire les délais de vente."
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    title: "Accompagnement Juridique",
    description: "Nous collaborons avec un réseau de notaires et avocats partenaires pour sécuriser chaque transaction et protéger vos intérêts."
  }
]

export function Services() {
  return (
    <div>
      {/* Hero */}
      <div className="relative bg-slate-900 py-28 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/properties/p5.jpg)` }} />
        <div className="container relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-serif text-white mb-4">
            Nos Services
          </motion.h1>
          <p className="text-slate-300 text-xl max-w-2xl mx-auto">
            Un accompagnement complet pour chaque étape de votre projet immobilier.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-2xl border border-border bg-white hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Process */}
      <div className="bg-slate-50 py-24">
        <div className="container text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">Notre Processus</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <p className="text-slate-600 max-w-xl mx-auto text-lg">
            Une approche structurée pour concrétiser votre projet en toute sérénité.
          </p>
        </div>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Nous définissons ensemble votre projet, vos critères et votre budget." },
              { step: "02", title: "Sélection", desc: "Nous sélectionnons les biens correspondant précisément à vos attentes." },
              { step: "03", title: "Visites", desc: "Nous organisons des visites privées et vous accompagnons à chaque étape." },
              { step: "04", title: "Transaction", desc: "Nous gérons la négociation et les formalités jusqu'à la remise des clés." }
            ].map((step, i) => (
              <div key={i} className="relative text-center">
                <div className="w-16 h-16 rounded-full bg-slate-900 text-white font-serif text-xl flex items-center justify-center mx-auto mb-4">
                  {step.step}
                </div>
                {i < 3 && <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] right-[-calc(50%-40px)] h-px bg-slate-200" />}
                <h3 className="text-xl font-serif text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary/5 border-y border-primary/15 py-20 text-center">
        <div className="container">
          <h2 className="text-3xl font-serif text-slate-900 mb-4">Démarrons votre projet ensemble</h2>
          <p className="text-slate-600 mb-8 text-lg">Contactez-nous pour une première consultation gratuite et confidentielle.</p>
          <Link to="/contact">
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white px-10">
              Prendre rendez-vous
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
