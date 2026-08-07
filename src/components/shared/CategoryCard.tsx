import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

interface CategoryCardProps {
  slug: string
  label: string
  description: string
  imageUrl: string
}

export function CategoryCard({ slug, label, imageUrl, description }: CategoryCardProps) {
  return (
    <Link to={`/type/${slug}`} className="block group">
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative rounded-xl overflow-hidden aspect-[3/4] cursor-pointer shadow-sm"
      >
        {/* Image avec zoom au hover */}
        <img
          src={imageUrl}
          alt={label}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Overlay permanent dégradé bas */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

        {/* Overlay hover supplémentaire */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Contenu */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          {/* Ligne décorative */}
          <div className="w-8 h-[2px] bg-primary mb-3 transition-all duration-500 group-hover:w-14" />

          {/* Titre */}
          <h3 className="font-serif text-2xl font-bold text-white leading-tight mb-2 tracking-tight">
            {label}
          </h3>

          {/* Description — visible seulement au hover */}
          <p className="text-slate-300 text-xs leading-relaxed line-clamp-2 max-h-0 overflow-hidden opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-500 mb-3">
            {description}
          </p>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors duration-300">
              Voir les annonces
            </span>
            <span className="flex items-center justify-center w-7 h-7 rounded-full border border-white/30 text-white/70 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
