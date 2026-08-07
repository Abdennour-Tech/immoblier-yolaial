import { Star, MessageCircle, MapPin } from "lucide-react"
import type { Review } from "@/data/mockData"

interface ReviewsSectionProps {
  reviews?: Review[]
  ratingsBreakdown?: {
    cleanliness: number
    accuracy: number
    checkIn: number
    communication: number
    location: number
    value: number
  }
  rating?: number
  reviewCount?: number
}

const formatScore = (score: number) => score.toFixed(1)

export function ReviewsSection({ reviews, ratingsBreakdown, rating, reviewCount }: ReviewsSectionProps) {
  if (!reviews || reviews.length === 0 || !ratingsBreakdown) {
    return null
  }

  const breakdownItems = [
    { label: "Propreté", value: ratingsBreakdown.cleanliness },
    { label: "Précision", value: ratingsBreakdown.accuracy },
    { label: "Arrivée", value: ratingsBreakdown.checkIn },
    { label: "Communication", value: ratingsBreakdown.communication },
    { label: "Emplacement", value: ratingsBreakdown.location },
    { label: "Qualité/prix", value: ratingsBreakdown.value },
  ]

  return (
    <div className="py-8 border-b border-border">
      {/* Header */}
      <div className="flex items-center gap-2 mb-8">
        <Star className="w-6 h-6 fill-slate-900 text-slate-900" />
        <h2 className="text-2xl font-serif text-slate-900">
          {rating ? formatScore(rating) : "N/A"} · {reviewCount} avis
        </h2>
      </div>

      {/* Ratings Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 mb-12">
        {breakdownItems.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <span className="text-slate-700">{item.label}</span>
            <div className="flex items-center gap-4 w-1/2">
              <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-slate-900 rounded-full" 
                  style={{ width: `${(item.value / 5) * 100}%` }} 
                />
              </div>
              <span className="text-xs font-semibold text-slate-900 w-6 text-right">
                {formatScore(item.value)}
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}
