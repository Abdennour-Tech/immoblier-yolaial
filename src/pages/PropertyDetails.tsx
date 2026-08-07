import { useParams, Link } from "react-router-dom"
import { properties, agents } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, ArrowLeft, Phone, Mail, Check, Star, Share, Heart } from "lucide-react"
import { useState } from "react"

import { PropertyGalleryGrid } from "@/components/property/PropertyGalleryGrid"
import { HostProfileCard } from "@/components/property/HostProfileCard"
import { AmenitiesSection } from "@/components/property/AmenitiesSection"
import { ReviewsSection } from "@/components/property/ReviewsSection"
import { PropertyPolicies } from "@/components/property/PropertyPolicies"
import { SimilarProperties } from "@/components/property/SimilarProperties"

export function PropertyDetails() {
  const { id } = useParams()
  const property = properties.find((p) => p.id === Number(id))
  const [activeImg, setActiveImg] = useState(0)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)
  const [showFullDesc, setShowFullDesc] = useState(false)

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(price) + " DH"

  if (!property) {
    return (
      <div className="container py-32 text-center">
        <h1 className="text-3xl font-serif mb-4">Propriété introuvable</h1>
        <Link to="/buy"><Button>Retour aux annonces</Button></Link>
      </div>
    )
  }

  const agent = agents.find((a) => a.id === property.agentId)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="min-h-screen">
      {/* Header Info */}
      <div className="container pt-8 pb-4">
        {/* Title & Actions */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
          <h1 className="text-3xl md:text-4xl font-serif text-slate-900 leading-tight">
            {property.title}
          </h1>
          <div className="flex items-center gap-4 shrink-0">
            <Button variant="ghost" className="gap-2 text-slate-700 underline underline-offset-2 hover:bg-slate-50">
              <Share className="w-4 h-4" /> Partager
            </Button>
            <Button variant="ghost" className="gap-2 text-slate-700 underline underline-offset-2 hover:bg-slate-50">
              <Heart className="w-4 h-4" /> Sauvegarder
            </Button>
          </div>
        </div>

        {/* Sub-header Stats */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-slate-700 font-medium mb-6">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-slate-900 text-slate-900" />
            <span>{property.rating ? property.rating.toFixed(1) : "N/A"}</span>
            <span className="underline ml-1">· {property.reviewCount} avis</span>
          </div>
          <span className="text-slate-300">•</span>
          <div className="flex items-center gap-1 underline">
            <MapPin className="w-4 h-4" />
            {property.city}, {property.address}
          </div>
        </div>

        {/* Image Gallery */}
        <PropertyGalleryGrid images={property.images} title={property.title} />
      </div>

      {/* Content Container */}
      <div className="container pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">

          {/* Left Column: Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Hosted by & Key Stats */}
            <div className="py-8 border-b border-border flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-serif text-slate-900 mb-2">
                  {property.category} entier · Hôte : {agent?.name || "L'Agence Premium"}
                </h2>
                <div className="flex flex-wrap gap-2 text-slate-600 text-base">
                  <span>{property.maxGuests || 4} voyageurs</span>
                  <span>·</span>
                  <span>{property.bedrooms || "–"} chambres</span>
                  <span>·</span>
                  <span>{property.bathrooms || "–"} salles de bain</span>
                  <span>·</span>
                  <span>{property.surface} m²</span>
                </div>
              </div>
              {agent && (
                <img src={agent.image} alt={agent.name} className="w-14 h-14 rounded-full object-cover shrink-0" />
              )}
            </div>

            {/* Description */}
            <div className="py-8 border-b border-border">
              <h2 className="text-2xl font-serif text-slate-900 mb-4">À propos de ce logement</h2>
              <div className="text-slate-700 leading-relaxed">
                <p className={showFullDesc ? "" : "line-clamp-4"}>
                  {property.description}
                </p>
                {property.description.length > 200 && (
                  <button
                    onClick={() => setShowFullDesc(!showFullDesc)}
                    className="font-semibold underline mt-2 hover:text-slate-900 text-slate-700"
                  >
                    {showFullDesc ? "Réduire" : "En savoir plus"}
                  </button>
                )}
              </div>
            </div>

            {/* Amenities */}
            <AmenitiesSection detailedAmenities={property.detailedAmenities} basicFeatures={property.features} />

            {/* Reviews Section */}
            <ReviewsSection
              reviews={property.reviews}
              ratingsBreakdown={property.ratingsBreakdown}
              rating={property.rating}
              reviewCount={property.reviewCount}
            />

            {/* Location / Map Placeholder */}
            <div className="py-8 border-b border-border">
              <h2 className="text-2xl font-serif text-slate-900 mb-6">Où se situe le logement</h2>
              <div className="w-full h-[400px] rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <MapPin className="w-10 h-10 mx-auto mb-2 text-slate-400" />
                  <p className="font-semibold text-slate-800">{property.city}</p>
                  <p className="text-sm mt-1">{property.address}</p>
                  <p className="text-xs text-slate-400 mt-4">(Carte interactive Google Maps / Mapbox)</p>
                </div>
              </div>
            </div>

            {/* Host Profile */}
            {agent && <HostProfileCard agent={agent} />}

            {/* Policies */}
            <PropertyPolicies policies={property.policies} />

          </div>

          {/* Right Column: Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white border border-border rounded-2xl shadow-xl p-6">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <span className="text-2xl font-bold text-slate-900">{formatPrice(property.price)}</span>
                  {property.type === "A Louer" && <span className="text-slate-600"> / mois</span>}
                </div>
              </div>

              <div className="border border-border rounded-xl p-4 mb-6">
                <h3 className="font-medium text-slate-900 mb-2">Contacter l'agent</h3>
                {agent && (
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <img src={agent.image} alt={agent.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="font-medium text-slate-900">{agent.name}</p>
                      <p className="text-xs">Réponse {agent.responseTime || "rapide"}</p>
                    </div>
                  </div>
                )}
              </div>

              {sent ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                    <Check className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="font-medium text-slate-800">Demande envoyée !</p>
                  <p className="text-sm text-muted-foreground mt-1">L'agent vous contactera bientôt.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <Input placeholder="Nom" value={name} onChange={e => setName(e.target.value)} required />
                  <Input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
                  <Input type="tel" placeholder="Téléphone" value={phone} onChange={e => setPhone(e.target.value)} />
                  <textarea
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[100px] resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Votre message..."
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                  />
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base font-semibold">
                    Demander une visite
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        <SimilarProperties currentProperty={property} allProperties={properties} />
      </div>
    </div>
  )
}
