import type { Property } from "@/data/mockData"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, MapPin, Maximize, Bed, Bath } from "lucide-react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

/** Mapping catégorie mockData → slug de la page dédiée */
const CATEGORY_TO_SLUG: Record<string, string> = {
  Villa: "villa",
  Appartement: "appartement",
  Studio: "appartement",
  Maison: "maison-riad",
  Bureau: "bureau",
  Terrain: "terrain-garage",
  Garage: "terrain-garage",
  "Espace Commercial": "bureau",
}

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-MA', { maximumFractionDigits: 0 }).format(price) + ' DH'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <Card className="overflow-hidden border-border bg-card text-card-foreground group">
        <div className="relative h-64 overflow-hidden">
          <img 
            src={property.images[0]} 
            alt={property.title} 
            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
          {/* Badge type cliquable → page dédiée */}
          <div className="absolute top-4 left-4 flex gap-2">
            <Link
              to={`/type/${CATEGORY_TO_SLUG[property.category] ?? "villa"}`}
              onClick={(e) => e.stopPropagation()}
              className="group/badge"
              title={`Voir tous les ${property.category}s`}
            >
              <Badge className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 group-hover/badge:scale-105 group-hover/badge:shadow-md cursor-pointer">
                {property.category}
              </Badge>
            </Link>
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
              {property.type}
            </Badge>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-4 right-4 bg-background/50 hover:bg-background/80 backdrop-blur-sm rounded-full"
          >
            <Heart className="w-5 h-5 text-slate-700 hover:text-red-500 transition-colors" />
          </Button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <p className="text-2xl font-serif text-white font-medium">{formatPrice(property.price)}</p>
          </div>
        </div>
        <CardContent className="p-5">
          <h3 className="font-serif text-lg font-medium leading-tight mb-2 line-clamp-1" title={property.title}>
            {property.title}
          </h3>
          <div className="flex items-center text-muted-foreground text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
            <span className="truncate">{property.city}, {property.address}</span>
          </div>
          
          <div className="flex items-center justify-between border-t border-border pt-4 mt-2">
            <div className="flex gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-1" title="Surface">
                <Maximize className="w-4 h-4" />
                <span>{property.surface} m²</span>
              </div>
              <div className="flex items-center gap-1" title="Chambres">
                <Bed className="w-4 h-4" />
                <span>{property.bedrooms}</span>
              </div>
              <div className="flex items-center gap-1" title="Salles de bain">
                <Bath className="w-4 h-4" />
                <span>{property.bathrooms}</span>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <Link to={`/property/${property.id}`} className="w-full">
              <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white transition-colors">
                Voir les détails
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
