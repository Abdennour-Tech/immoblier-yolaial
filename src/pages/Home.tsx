import { useState, useRef, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { properties } from "@/data/mockData"
import { PropertyCard } from "@/components/shared/PropertyCard"
import { CategoryCard } from "@/components/shared/CategoryCard"
import { TYPE_CONFIGS } from "@/hooks/usePropertiesByType"

export function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const resultsRef = useRef<HTMLElement>(null)

  const categoryCards = TYPE_CONFIGS.map((tc) => {
    const matchingProps = properties.filter((p) =>
      (tc.categories as string[]).includes(p.category)
    )
    const representative =
      matchingProps.find((p) => p.isFeatured) ?? matchingProps[0]
    return {
      ...tc,
      count: matchingProps.length,
      imageUrl: representative?.images[0] ?? `${import.meta.env.BASE_URL}images/hero/hero-bg.jpg`,
    }
  })

  // Real-time filtering logic
  const filteredProperties = useMemo(() => {
    if (!searchQuery && selectedType === "all") return []
    
    return properties.filter((p) => {
      // Check query (City, Neighborhood/Address, Title, Description)
      const q = searchQuery.toLowerCase()
      const matchesQuery = q === "" || 
        p.city.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      
      // Check category type
      let matchesType = true
      if (selectedType !== "all") {
        if (selectedType === "villa") matchesType = p.category === "Villa"
        if (selectedType === "appartement") matchesType = p.category === "Appartement"
        if (selectedType === "riad") matchesType = p.category === "Maison"
        if (selectedType === "bureau") matchesType = p.category === "Bureau"
        if (selectedType === "terrain-garage") matchesType = p.category === "Terrain" || p.category === "Espace Commercial"
      }

      return matchesQuery && matchesType
    })
  }, [searchQuery, selectedType])

  const hasActiveSearch = searchQuery.length > 0 || selectedType !== "all"

  const handleSearchClick = () => {
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/hero/hero-bg.jpg)` }}
        >
          <div className="absolute inset-0 bg-slate-900/40" />
        </div>
        
        <div className="container relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 drop-shadow-lg"
          >
            L'Excellence Immobilière <br />au Maroc
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto drop-shadow"
          >
            Découvrez une collection exclusive de villas, appartements et riads de prestige.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white/95 backdrop-blur p-4 rounded-lg shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row gap-4"
          >
            <Input 
              placeholder="Ville, Quartier, Mot-clé..." 
              className="md:flex-1 bg-white border-slate-200 h-12 text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="md:w-[200px] bg-white border-slate-200 h-12 text-base">
                <SelectValue placeholder="Type de bien" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les types</SelectItem>
                <SelectItem value="villa">Villa</SelectItem>
                <SelectItem value="appartement">Appartement</SelectItem>
                <SelectItem value="riad">Maison / Riad</SelectItem>
                <SelectItem value="bureau">Bureau</SelectItem>
                <SelectItem value="terrain-garage">Terrain / Garage</SelectItem>
              </SelectContent>
            </Select>
            <Button
              className="h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground text-base w-full md:w-auto"
              onClick={handleSearchClick}
            >
              <Search className="w-5 h-5 mr-2" />
              Rechercher
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Search Results Section */}
      <AnimatePresence>
        {hasActiveSearch && (
          <motion.section 
            ref={resultsRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="py-16 bg-white overflow-hidden scroll-mt-20 border-b border-slate-100"
          >
            <div className="container">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-serif text-slate-900">
                  Résultats de recherche
                </h2>
                <Badge variant="outline" className="text-sm font-medium">
                  {filteredProperties.length} bien{filteredProperties.length !== 1 ? 's' : ''} trouvé{filteredProperties.length !== 1 ? 's' : ''}
                </Badge>
              </div>

              {filteredProperties.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-slate-700 mb-2">Aucun bien ne correspond à votre recherche</h3>
                  <p className="text-slate-500">Essayez de modifier vos critères de recherche (ville, type de bien, mot-clé).</p>
                  <Button 
                    variant="outline" 
                    className="mt-6"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedType("all");
                    }}
                  >
                    Réinitialiser la recherche
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {filteredProperties.map((property) => (
                    <motion.div
                      key={property.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <PropertyCard property={property} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Featured Properties (Categories) */}
      <section className="py-24 bg-slate-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4">Sélection Exclusive</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Nos propriétés les plus remarquables, sélectionnées avec soin pour répondre à vos exigences d'exception.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {categoryCards.map((cat) => (
              <CategoryCard
                key={cat.slug}
                slug={cat.slug}
                label={cat.heading}
                description={cat.description}
                imageUrl={cat.imageUrl}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/buy">
              <Button variant="outline" size="lg" className="border-slate-300 text-slate-700 hover:bg-slate-100 font-medium px-8">
                Découvrir toutes nos propriétés
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Listings */}
      <section className="py-24 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-4 text-center">Nos dernières annonces</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-12"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-slate-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-6">L'Art de Vivre, Signé L'Agence Premium</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Forts de notre expertise sur le marché immobilier marocain de luxe, nous vous accompagnons dans toutes les étapes de votre projet. Que vous cherchiez une villa contemporaine à Casablanca, un riad authentique à Marrakech ou un pied-à-terre vue mer à Tanger, notre équipe dédiée met tout en œuvre pour dénicher la perle rare.
              </p>
              <div className="space-y-4">
                {[
                  "Un portefeuille de biens exclusifs et off-market.",
                  "Un accompagnement sur-mesure et confidentiel.",
                  "Une expertise juridique et fiscale approfondie."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[600px] rounded-lg overflow-hidden shadow-2xl">
              <img 
                src={`${import.meta.env.BASE_URL}images/home-interior.jpg`} 
                alt="Intérieur luxueux" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
