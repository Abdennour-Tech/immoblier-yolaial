import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Search, X, SlidersHorizontal, ArrowLeft } from "lucide-react"
import { usePropertiesByType, TYPE_CONFIGS } from "@/hooks/usePropertiesByType"
import { PropertyCard } from "@/components/shared/PropertyCard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import type { Property } from "@/data/mockData"

const ITEMS_PER_PAGE = 12

export function PropertyTypePage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { config, properties: allProps } = usePropertiesByType(slug ?? "")

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCity, setSelectedCity] = useState("all")
  const [sortBy, setSortBy] = useState("default")
  const [page, setPage] = useState(1)

  // Reset pagination when filters change
  useEffect(() => {
    setPage(1)
  }, [searchQuery, selectedCity, sortBy, slug])

  // SEO — titre dynamique
  useEffect(() => {
    if (config) {
      document.title = `${config.heading} | L'Agence Premium`
    }
    return () => {
      document.title = "L'Agence Premium — Immobilier de Luxe au Maroc"
    }
  }, [config])

  // Page 404 si slug inconnu
  if (!config) {
    return (
      <div className="container py-32 text-center">
        <h1 className="text-3xl font-serif mb-4">Type de bien introuvable</h1>
        <Link to="/buy">
          <Button>Voir tous les biens</Button>
        </Link>
      </div>
    )
  }

  // Villes disponibles pour ce type
  const cities = [...new Set(allProps.map((p) => p.city))].sort()

  // Filtrage + tri
  const filtered = allProps
    .filter((p) => selectedCity === "all" || p.city === selectedCity)
    .filter(
      (p) =>
        searchQuery === "" ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.address.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a: Property, b: Property) => {
      if (sortBy === "price-asc") return a.price - b.price
      if (sortBy === "price-desc") return b.price - a.price
      if (sortBy === "surface") return b.surface - a.surface
      return 0
    })

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice(0, page * ITEMS_PER_PAGE)
  const hasMore = page < totalPages

  const activeFilters = [
    selectedCity !== "all" && { key: "city", label: selectedCity, reset: () => setSelectedCity("all") },
  ].filter(Boolean) as { key: string; label: string; reset: () => void }[]

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── En-tête Hero ─────────────────────────────── */}
      <section className="relative bg-slate-900 py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/hero/hero-bg.jpg)` }}
        />
        <div className="container relative z-10">
          {/* Breadcrumb */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </button>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl">{config.emoji}</span>
              <span className="text-primary font-serif text-sm uppercase tracking-widest">
                L'Agence Premium
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">
              {config.heading}
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl">{config.description}</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-px w-12 bg-primary" />
              <span className="text-slate-400 text-sm">
                {filtered.length} bien{filtered.length !== 1 ? "s" : ""} disponible{filtered.length !== 1 ? "s" : ""}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Raccourcis par type ──────────────────────── */}
      <div className="bg-white border-b border-border overflow-x-auto">
        <div className="container py-3 flex gap-2">
          {TYPE_CONFIGS.map((tc) => (
            <Link key={tc.slug} to={`/type/${tc.slug}`}>
              <Badge
                variant={tc.slug === slug ? "default" : "secondary"}
                className={`cursor-pointer whitespace-nowrap text-xs px-3 py-1 ${
                  tc.slug === slug
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-slate-100"
                }`}
              >
                {tc.emoji} {tc.label}
              </Badge>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Barre de filtres sticky ──────────────────── */}
      <div className="sticky top-20 z-30 bg-white border-b border-border shadow-sm">
        <div className="container py-4">
          <div className="flex flex-col md:flex-row gap-3 items-center">
            {/* Recherche texte */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Ville, adresse, mot-clé..."
                className="pl-10 h-11"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>

            {/* Filtre ville */}
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full md:w-[180px] h-11">
                <SelectValue placeholder="Ville" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les villes</SelectItem>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Tri */}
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
              title="Filtres avancés"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </Button>
          </div>

          {/* Filtres actifs */}
          {activeFilters.length > 0 && (
            <div className="flex gap-2 mt-3 flex-wrap">
              {activeFilters.map((f) => (
                <Badge
                  key={f.key}
                  variant="secondary"
                  className="cursor-pointer"
                  onClick={f.reset}
                >
                  {f.label} <X className="w-3 h-3 ml-1" />
                </Badge>
              ))}
              <button
                className="text-xs text-muted-foreground underline"
                onClick={() => {
                  setSelectedCity("all")
                  setSearchQuery("")
                }}
              >
                Réinitialiser
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Grille des biens ─────────────────────────── */}
      <div className="container py-12 flex-1">
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground">
            <p className="text-xl mb-4">Aucun bien trouvé pour ces critères.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedCity("all")
              }}
            >
              Réinitialiser les filtres
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginated.map((property, idx) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </div>

            {/* Charger plus */}
            {hasMore && (
              <div className="text-center mt-12">
                <Button
                  variant="outline"
                  size="lg"
                  className="px-10 border-slate-300 text-slate-700 hover:bg-slate-50"
                  onClick={() => setPage((p) => p + 1)}
                >
                  Charger plus ({filtered.length - paginated.length} restants)
                </Button>
              </div>
            )}

            {/* Compteur */}
            <p className="text-center text-sm text-muted-foreground mt-6">
              {paginated.length} / {filtered.length} biens affichés
            </p>
          </>
        )}
      </div>

      {/* ── Autres catégories ────────────────────────── */}
      <section className="bg-slate-50 border-t border-border py-12">
        <div className="container">
          <h2 className="text-xl font-serif text-slate-900 mb-6 text-center">
            Explorer d'autres types de biens
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {TYPE_CONFIGS.filter((tc) => tc.slug !== slug).map((tc) => (
              <Link key={tc.slug} to={`/type/${tc.slug}`}>
                <div className="bg-white rounded-xl border border-border p-5 text-center hover:border-primary hover:shadow-md transition-all group cursor-pointer">
                  <div className="text-3xl mb-2">{tc.emoji}</div>
                  <p className="text-sm font-medium text-slate-800 group-hover:text-primary transition-colors">
                    {tc.label}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
