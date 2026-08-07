import { properties, type Property } from "@/data/mockData"

export interface TypeConfig {
  slug: string
  label: string
  heading: string
  description: string
  /** Catégories du mockData correspondant à ce type */
  categories: Property["category"][]
  emoji: string
}

/** Configuration de chaque type de bien */
export const TYPE_CONFIGS: TypeConfig[] = [
  {
    slug: "villa",
    label: "Villas",
    heading: "Nos Villas",
    description:
      "Découvrez notre sélection exclusive de villas de prestige au Maroc — piscines privées, jardins paysagers et finitions haut de gamme dans les meilleurs quartiers du Royaume.",
    categories: ["Villa"],
    emoji: "🏡",
  },
  {
    slug: "appartement",
    label: "Appartements",
    heading: "Nos Appartements",
    description:
      "Des appartements contemporains et lumineux à Casablanca, Marrakech, Tanger et partout au Maroc. De la location meublée au penthouse d'exception.",
    categories: ["Appartement", "Studio"],
    emoji: "🏢",
  },
  {
    slug: "maison-riad",
    label: "Maisons & Riads",
    heading: "Maisons & Riads",
    description:
      "Plongez dans l'authenticité marocaine avec nos riads rénovés et maisons traditionnelles, nichés au cœur des médinas ou dans des quartiers résidentiels prisés.",
    categories: ["Maison"],
    emoji: "🏰",
  },
  {
    slug: "bureau",
    label: "Bureaux",
    heading: "Nos Bureaux",
    description:
      "Plateaux de bureaux premium, espaces coworking et immeubles d'entreprise dans les zones d'affaires les plus stratégiques du Maroc.",
    categories: ["Bureau"],
    emoji: "🏛️",
  },
  {
    slug: "terrain-garage",
    label: "Terrains & Garages",
    heading: "Terrains & Garages",
    description:
      "Terrains constructibles, domaines agricoles et garages commerciaux : investissez dans le foncier marocain avec l'expertise de L'Agence Premium.",
    categories: ["Terrain", "Garage"],
    emoji: "🌍",
  },
]

/** Trouve la config par slug */
export function getTypeConfig(slug: string): TypeConfig | undefined {
  return TYPE_CONFIGS.find((c) => c.slug === slug)
}

/** Hook : retourne les propriétés filtrées pour un slug donné */
export function usePropertiesByType(slug: string) {
  const config = getTypeConfig(slug)
  if (!config) return { config: null, properties: [] }

  const filtered = properties.filter((p) =>
    (config.categories as string[]).includes(p.category)
  )

  return { config, properties: filtered }
}

/** Mapping slug → catégories (pour le formulaire Home) */
export const SLUG_TO_CATEGORY_MAP: Record<string, string> = {
  villa: "Villa",
  appartement: "Appartement",
  "maison-riad": "Maison",
  bureau: "Bureau",
  "terrain-garage": "Terrain",
}
