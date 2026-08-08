import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { useSearchParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { properties } from "@/data/mockData"
import { PropertyCard } from "@/components/shared/PropertyCard"

interface PropertiesListProps {
  listingType: "A Vendre" | "A Louer"
}

export function PropertiesList({ listingType }: PropertiesListProps) {
  const [searchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") ?? "")
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") ?? "all")
  const [selectedCity, setSelectedCity] = useState("all")
  const [sortBy, setSortBy] = useState("default")
  const [showFilters, setShowFilters] = useState(false)

  // Mettre à jour les filtres si les query params changent (navigation depuis Home)
  useEffect(() => {
    const cat = searchParams.get("category")
    const q = searchParams.get("q")
    if (cat) setSelectedCategory(cat)
    if (q) setSearchQuery(q)
  }, [searchParams])

  const filtered = properties
    .filter((p) => p.type === listingType)
    .filter((p) => selectedCategory === "all" || p.category === selectedCategory)
    .filter((p) => selectedCity === "all" || p.city === selectedCity)
    .filter((p) =>
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.address.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price
      if (sortBy === "price-desc") return b.price - a.price
      if (sortBy === "surface") return b.surface - a.surface
      return 0
    })

  const cities = [...new Set(properties.filter(p => p.type === listingType).map(p => p.city))]
  const categories = [...new Set(properties.filter(p => p.type === listingType).map(p => p.category))]

  return (
    <div>
      {/* Header Banner */}
      <div className="relative bg-slate-900 py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/hero/hero-bg.jpg)` }}
        />
        <div className="container relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif text-white mb-4"
          >
            {listingType === "A Vendre" ? "Biens à Vendre" : "Biens à Louer"}
          </motion.h1>
          <p className="text-slate-300 text-lg">
            {filtered.length} bien{filtered.length !== 1 ? "s" : ""} disponible{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="sticky top-20 z-30 bg-white border-b border-border shadow-sm">
        <div className="container py-4">
          <div className="flex flex-col md:flex-row gap-3 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par ville, adresse..."
                className="pl-10 h-11"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>

            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full md:w-[180px] h-11">
                <SelectValue placeholder="Ville" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les villes</SelectItem>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>{city}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-[180px] h-11">
                <SelectValue placeholder="Type de bien" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les types</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-[180px] h-11">
                <SelectValue placeholder="Trier par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Pertinence</SelectItem>
                <SelectItem value="price-asc">Prix croissant</SelectItem>
                <SelectItem value="price-desc">Prix décroissant</SelectItem>
                <SelectItem value="surface">Surface</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 flex-shrink-0"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </Button>
          </div>

          {/* Active filters */}
          {(selectedCategory !== "all" || selectedCity !== "all") && (
            <div className="flex gap-2 mt-3 flex-wrap">
              {selectedCategory !== "all" && (
                <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedCategory("all")}>
                  {selectedCategory} <X className="w-3 h-3 ml-1" />
                </Badge>
              )}
              {selectedCity !== "all" && (
                <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedCity("all")}>
                  {selectedCity} <X className="w-3 h-3 ml-1" />
                </Badge>
              )}
              <button
                className="text-xs text-muted-foreground underline"
                onClick={() => { setSelectedCategory("all"); setSelectedCity("all") }}
              >
                Réinitialiser
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="container py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground">
            <p className="text-xl mb-4">Aucun bien trouvé.</p>
            <Button variant="outline" onClick={() => { setSearchQuery(""); setSelectedCategory("all"); setSelectedCity("all") }}>
              Réinitialiser les filtres
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((property, idx) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
