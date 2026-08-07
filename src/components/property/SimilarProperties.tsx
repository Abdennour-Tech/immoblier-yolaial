import { PropertyCard } from "@/components/shared/PropertyCard"
import type { Property } from "@/data/mockData"

interface SimilarPropertiesProps {
  currentProperty: Property
  allProperties: Property[]
}

export function SimilarProperties({ currentProperty, allProperties }: SimilarPropertiesProps) {
  // Find similar properties: same category or same city, exclude current
  const similar = allProperties
    .filter(p => p.id !== currentProperty.id)
    .filter(p => p.category === currentProperty.category || p.city === currentProperty.city)
    .slice(0, 4)

  if (similar.length === 0) return null

  return (
    <div className="py-12 border-t border-border mt-12">
      <h2 className="text-2xl font-serif text-slate-900 mb-6">Propriétés similaires</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {similar.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  )
}
