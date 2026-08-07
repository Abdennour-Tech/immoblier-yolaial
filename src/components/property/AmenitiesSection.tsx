import { useState } from "react"
import { Bath, Droplets, Shirt, Bed, Utensils, Snowflake, Wifi, Laptop, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/shared/Modal"
import type { DetailedAmenity } from "@/data/mockData"

interface AmenitiesSectionProps {
  detailedAmenities?: DetailedAmenity[]
  basicFeatures: string[]
}

// Map string icon names to Lucide components
const iconMap: Record<string, React.ElementType> = {
  bath: Bath,
  droplets: Droplets,
  shirt: Shirt,
  bed: Bed,
  utensils: Utensils,
  snowflake: Snowflake,
  wifi: Wifi,
  laptop: Laptop,
}

export function AmenitiesSection({ detailedAmenities, basicFeatures }: AmenitiesSectionProps) {
  const [showModal, setShowModal] = useState(false)

  // Fallback to basic features if detailed are missing
  if (!detailedAmenities || detailedAmenities.length === 0) {
    return (
      <div className="py-8 border-b border-border">
        <h2 className="text-2xl font-serif text-slate-900 mb-6">Ce que propose ce logement</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
          {basicFeatures.map((f, i) => (
            <li key={i} className="flex items-center gap-4 text-slate-700">
              <Check className="w-6 h-6 text-slate-400" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  // Flatten some items to show on the main page (up to 6)
  const displayAmenities = detailedAmenities.flatMap(cat => cat.items).slice(0, 6)

  return (
    <>
      <div className="py-8 border-b border-border">
        <h2 className="text-2xl font-serif text-slate-900 mb-6">Ce que propose ce logement</h2>
        
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-6">
          {displayAmenities.map((item, idx) => {
            const Icon = iconMap[item.icon] || Check
            return (
              <li key={idx} className="flex items-center gap-4 text-slate-700">
                <Icon className="w-6 h-6 text-slate-700 stroke-[1.5]" />
                <span>{item.name}</span>
              </li>
            )
          })}
        </ul>

        <Button 
          variant="outline" 
          className="border-slate-900 text-slate-900 hover:bg-slate-50 font-semibold px-6 h-12 rounded-lg"
          onClick={() => setShowModal(true)}
        >
          Afficher les équipements
        </Button>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Ce que propose ce logement">
        <div className="space-y-8">
          {detailedAmenities.map((category, idx) => (
            <div key={idx}>
              <h3 className="font-semibold text-lg text-slate-900 mb-4">{category.category}</h3>
              <ul className="space-y-4">
                {category.items.map((item, i) => {
                  const Icon = iconMap[item.icon] || Check
                  return (
                    <li key={i} className="flex items-start gap-4 py-2 border-b border-slate-100 last:border-0">
                      <Icon className="w-6 h-6 text-slate-700 stroke-[1.5] shrink-0" />
                      <div>
                        <p className="text-slate-800">{item.name}</p>
                        {item.description && (
                          <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </Modal>
    </>
  )
}
