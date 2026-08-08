export interface Agent {
  id: number;
  name: string;
  role: string;
  phone: string;
  email: string;
  image: string;
  isSuperhost?: boolean;
  responseRate?: number;
  responseTime?: string;
  joinedDate?: string;
}

export interface Review {
  id: number;
  author: string;
  avatar: string;
  location: string;
  date: string;
  text: string;
  rating: number;
}

export interface DetailedAmenity {
  category: string;
  items: {
    name: string;
    icon: string;
    description?: string;
  }[];
}

export interface Property {
  id: number;
  title: string;
  category: 'Appartement' | 'Maison' | 'Villa' | 'Studio' | 'Bureau' | 'Espace Commercial' | 'Terrain' | 'Garage';
  type: 'A Vendre' | 'A Louer';
  price: number;
  city: string;
  address: string;
  surface: number;
  bedrooms: number;
  bathrooms: number;
  agentId: number;
  images: string[];
  features: string[];
  description: string;
  isFeatured?: boolean;

  // New Airbnb-style fields
  rating?: number;
  reviewCount?: number;
  maxGuests?: number;
  detailedAmenities?: DetailedAmenity[];
  ratingsBreakdown?: {
    cleanliness: number;
    accuracy: number;
    checkIn: number;
    communication: number;
    location: number;
    value: number;
  };
  reviews?: Review[];
  policies?: {
    checkIn: string;
    checkOut: string;
    cancellation: string;
    rules: string[];
    safety: string[];
  };
  coordinates?: { lat: number; lng: number };
}

// In this single-agency app, these are the staff members of "L'Agence Premium"
export const agents: Agent[] = [
  { id: 1, name: "Youssef El Amrani", role: "Directeur d'Agence", phone: "+212 6 00 00 00 01", email: "youssef@agencepremium.ma", image: import.meta.env.BASE_URL + "images/agents/agent-1.jpg", isSuperhost: true, responseRate: 100, responseTime: "dans l'heure", joinedDate: "2015" },
  { id: 2, name: "Fatima Zahra Bennani", role: "Consultante Luxe", phone: "+212 6 00 00 00 02", email: "fatima@agencepremium.ma", image: import.meta.env.BASE_URL + "images/agents/agent-2.jpg", isSuperhost: true, responseRate: 98, responseTime: "dans les 2 heures", joinedDate: "2018" },
  { id: 3, name: "Karim Tazi", role: "Expert Immobilier", phone: "+212 6 00 00 00 03", email: "karim@agencepremium.ma", image: import.meta.env.BASE_URL + "images/agents/agent-3.jpg", isSuperhost: false, responseRate: 95, responseTime: "dans la journée", joinedDate: "2020" },
];

// Helper to add Airbnb-style mock data to properties
const enrichProperty = (p: Property): Property => {
  return {
    ...p,
    rating: p.rating || (4.5 + Math.random() * 0.5), // 4.5 to 5.0
    reviewCount: p.reviewCount || Math.floor(Math.random() * 150) + 10,
    maxGuests: p.maxGuests || (p.bedrooms ? p.bedrooms * 2 : 2),
    detailedAmenities: p.detailedAmenities || [
      {
        category: "Salle de bain",
        items: [
          { name: "Sèche-cheveux", icon: "bath" },
          { name: "Eau chaude", icon: "droplets" }
        ]
      },
      {
        category: "Chambre et linge",
        items: [
          { name: "Lave-linge", icon: "shirt" },
          { name: "Équipements de base", icon: "bed", description: "Serviettes, draps, savon et papier toilette" }
        ]
      },
      {
        category: "Cuisine et salle à manger",
        items: [
          { name: "Cuisine", icon: "utensils", description: "Espace où les voyageurs peuvent cuisiner" },
          { name: "Réfrigérateur", icon: "snowflake" }
        ]
      },
      {
        category: "Internet et bureau",
        items: [
          { name: "Wifi", icon: "wifi" },
          { name: "Espace de travail dédié", icon: "laptop" }
        ]
      }
    ],
    ratingsBreakdown: p.ratingsBreakdown || {
      cleanliness: (4.6 + Math.random() * 0.4),
      accuracy: (4.7 + Math.random() * 0.3),
      checkIn: (4.8 + Math.random() * 0.2),
      communication: (4.8 + Math.random() * 0.2),
      location: (4.5 + Math.random() * 0.5),
      value: (4.4 + Math.random() * 0.6),
    },
    reviews: p.reviews || [
      {
        id: 1,
        author: "Sophie",
        avatar: "https://i.pravatar.cc/150?u=sophie",
        location: "Paris, France",
        date: "Août 2026",
        text: "Superbe séjour ! L'endroit est exactement comme sur les photos, très propre et bien situé. L'hôte était très réactif.",
        rating: 5
      },
      {
        id: 2,
        author: "Marc",
        avatar: "https://i.pravatar.cc/150?u=marc",
        location: "Lyon, France",
        date: "Juillet 2026",
        text: "Très bel appartement. Quelques petits soucis avec le wifi le premier jour mais vite résolus. Je recommande vivement.",
        rating: 4
      },
      {
        id: 3,
        author: "Nadia",
        avatar: "https://i.pravatar.cc/150?u=nadia",
        location: "Bruxelles, Belgique",
        date: "Juin 2026",
        text: "Expérience incroyable. La vue est magnifique et les équipements sont de très haute qualité. Le lit est très confortable.",
        rating: 5
      }
    ],
    policies: p.policies || {
      checkIn: "15:00 - 20:00",
      checkOut: "11:00",
      cancellation: "Annulation gratuite pendant 48 heures.",
      rules: ["Non fumeur", "Pas d'animaux", "Pas de fêtes ou de soirées"],
      safety: ["Détecteur de fumée", "Kit de premiers secours", "Extincteur"]
    },
    coordinates: p.coordinates || { lat: 33.5731, lng: -7.5898 } // Default Casa
  };
};

const rawProperties: Property[] = [
  {
    id: 1,
    title: "Appartement Haut Standing à Gauthier",
    category: "Appartement",
    type: "A Vendre",
    price: 2850000,
    city: "Casablanca",
    address: "Bd Moulay Youssef, Gauthier",
    surface: 120,
    bedrooms: 3,
    bathrooms: 2,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p1-1.jpg", import.meta.env.BASE_URL + "images/properties/p1-2.jpg"],
    features: ["Balcon", "Climatisation centralisée", "Parking titré"],
    description: "Superbe appartement traversant au cœur de Gauthier, finitions haut de gamme, marbre au sol et boiserie en chêne.",
    isFeatured: true
  },
  {
    id: 2,
    title: "Villa avec Piscine à la Palmeraie",
    category: "Villa",
    type: "A Vendre",
    price: 8500000,
    city: "Marrakech",
    address: "Circuit de la Palmeraie",
    surface: 350,
    bedrooms: 5,
    bathrooms: 4,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p2.jpg"],
    features: ["Piscine privée", "Jardin paysager", "Cheminée", "Chambre de personnel"],
    description: "Une oasis de tranquillité. Cette somptueuse villa de style arabo-andalou offre de vastes espaces de vie ouverts sur un jardin luxuriant.",
    isFeatured: true
  },
  {
    id: 3,
    title: "Appartement Meublé Vue Mer",
    category: "Appartement",
    type: "A Louer",
    price: 12000,
    city: "Tanger",
    address: "Avenue Mohamed VI, Malabata",
    surface: 85,
    bedrooms: 2,
    bathrooms: 1,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p3.jpg"],
    features: ["Vue Mer", "Meublé", "Résidence sécurisée"],
    description: "Appartement moderne entièrement meublé, offrant une vue imprenable sur la baie de Tanger depuis son grand balcon."
  },
  {
    id: 4,
    title: "Riad Traditionnel Rénové",
    category: "Maison",
    type: "A Vendre",
    price: 3200000,
    city: "Fès",
    address: "Derb Sidi Ahmed, Médina",
    surface: 180,
    bedrooms: 4,
    bathrooms: 3,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p4.jpg"],
    features: ["Patio arboré", "Fontaine", "Terrasse panoramique"],
    description: "Magnifique Riad restauré dans le respect des traditions fassies, zellige beldi et plâtre sculpté."
  },
  {
    id: 5,
    title: "Plateau de Bureaux Moderne",
    category: "Bureau",
    type: "A Louer",
    price: 45000,
    city: "Casablanca",
    address: "Tour CFC, Casa Finance City",
    surface: 250,
    bedrooms: 0,
    bathrooms: 2,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p5.jpg"],
    features: ["Fibre optique", "Open space", "Salles de réunion vitrées", "Vue dégagée"],
    description: "Bureaux premium situés au cœur du quartier financier de Casablanca."
  },
  {
    id: 6,
    title: "Villa Contemporaine avec Jardin",
    category: "Villa",
    type: "A Vendre",
    price: 6200000,
    city: "Rabat",
    address: "Hay Riad, Secteur 21",
    surface: 280,
    bedrooms: 4,
    bathrooms: 3,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p6.jpg"],
    features: ["Architecture moderne", "Grandes baies vitrées", "Cuisine équipée", "Garage double"],
    description: "Villa aux lignes épurées et volumes généreux, située dans l'un des quartiers les plus prisés de Rabat."
  },
  {
    id: 7,
    title: "Local Commercial Centre-Ville",
    category: "Espace Commercial",
    type: "A Vendre",
    price: 4500000,
    city: "Marrakech",
    address: "Avenue Mohamed V, Guéliz",
    surface: 95,
    bedrooms: 0,
    bathrooms: 1,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p7.jpg"],
    features: ["Emplacement numéro 1", "Vitrine de 8m", "Mezzanine"],
    description: "Local exceptionnel sur l'artère principale de Guéliz, idéal pour enseigne de luxe ou franchise."
  },
  {
    id: 8,
    title: "Villa Pieds dans l'Eau",
    category: "Villa",
    type: "A Vendre",
    price: 12000000,
    city: "Tanger",
    address: "Cap Spartel",
    surface: 400,
    bedrooms: 5,
    bathrooms: 5,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p8.jpg"],
    features: ["Accès direct plage", "Piscine à débordement", "Domotique complète"],
    description: "Un bien rare et prestigieux offrant une vue à 180° sur le détroit de Gibraltar.",
    isFeatured: true
  },
  {
    id: 9,
    title: "Penthouse avec Terrasse Panoramique",
    category: "Appartement",
    type: "A Vendre",
    price: 5800000,
    city: "Casablanca",
    address: "Corniche Ain Diab",
    surface: 200,
    bedrooms: 4,
    bathrooms: 3,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p9.jpg"],
    features: ["Toit terrasse privatif", "Jacuzzi", "Double exposition"],
    description: "Penthouse exclusif avec vaste terrasse aménagée dominant l'océan Atlantique."
  },
  {
    id: 10,
    title: "Studio Meublé Proche Université",
    category: "Studio",
    type: "A Louer",
    price: 3500,
    city: "Rabat",
    address: "Quartier Agdal",
    surface: 35,
    bedrooms: 1,
    bathrooms: 1,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p10.jpg"],
    features: ["Meublé", "Fibre optique incluse", "Sécurisé"],
    description: "Petit cocon idéal pour étudiant ou jeune actif, situé à deux pas du tramway."
  },
  {
    id: 11,
    title: "Riad de Luxe avec Spa",
    category: "Maison",
    type: "A Vendre",
    price: 15000000,
    city: "Marrakech",
    address: "Riad Zitoun Jdid, Médina",
    surface: 500,
    bedrooms: 8,
    bathrooms: 6,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p11.jpg"],
    features: ["Hammam traditionnel", "Bassin chauffé", "Maison d'hôtes exploitée"],
    description: "Véritable joyau architectural, ce riad titré est actuellement exploité comme maison d'hôtes de prestige."
  },
  {
    id: 12,
    title: "Appartement Neuf Résidence Fermée",
    category: "Appartement",
    type: "A Vendre",
    price: 1450000,
    city: "Kénitra",
    address: "Résidence Al Wifaq, Centre",
    surface: 90,
    bedrooms: 3,
    bathrooms: 1,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p12.jpg"],
    features: ["Espaces verts", "Aire de jeux", "Sécurité 24/7"],
    description: "Appartement neuf, jamais habité, parfait pour une petite famille dans un environnement sécurisé."
  },
  {
    id: 13,
    title: "Immeuble de Bureaux Standing",
    category: "Bureau",
    type: "A Louer",
    price: 85000,
    city: "Casablanca",
    address: "Bd Zerktouni, Maârif",
    surface: 500,
    bedrooms: 0,
    bathrooms: 4,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p13.jpg"],
    features: ["Immeuble indépendant", "Ascenseur privatif", "Climatisation"],
    description: "Plateaux de bureaux sur deux niveaux, idéals pour siège social d'entreprise."
  },
  {
    id: 14,
    title: "Duplex de Charme Art Déco",
    category: "Appartement",
    type: "A Vendre",
    price: 3900000,
    city: "Casablanca",
    address: "Bd d'Anfa",
    surface: 160,
    bedrooms: 3,
    bathrooms: 2,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p14.jpg"],
    features: ["Belle hauteur sous plafond", "Moulures d'époque", "Parquet massif"],
    description: "Appartement d'exception conservant tout le cachet de l'architecture Art Déco casablancaise."
  },
  {
    id: 15,
    title: "Maison Traditionnelle avec Patio",
    category: "Maison",
    type: "A Vendre",
    price: 1800000,
    city: "Meknès",
    address: "Quartier Ismaïlia",
    surface: 140,
    bedrooms: 3,
    bathrooms: 2,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p15.jpg"],
    features: ["Zellige", "Patio central", "Terrasse"],
    description: "Charmante demeure traditionnelle située dans un quartier calme et historique."
  },
  {
    id: 16,
    title: "Espace Coworking Équipé",
    category: "Bureau",
    type: "A Louer",
    price: 25000,
    city: "Rabat",
    address: "Technopolis, Salé",
    surface: 200,
    bedrooms: 0,
    bathrooms: 2,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p16.jpg"],
    features: ["Mobilier inclus", "Internet très haut débit", "Cuisine aménagée"],
    description: "Espace de travail moderne et prêt à l'emploi au cœur de la zone franche technologique."
  },
  {
    id: 17,
    title: "Villa d'Exception Vue Océan",
    category: "Villa",
    type: "A Vendre",
    price: 22000000,
    city: "Casablanca",
    address: "Dar Bouazza, Bord de mer",
    surface: 600,
    bedrooms: 6,
    bathrooms: 5,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p17.jpg"],
    features: ["Cinéma privé", "Salle de sport", "Piscine miroir", "Accès plage"],
    description: "La quintessence du luxe. Cette villa offre des prestations uniques et une vue spectaculaire sur l'océan."
  },
  {
    id: 18,
    title: "T3 Lumineux avec Balcon",
    category: "Appartement",
    type: "A Louer",
    price: 8500,
    city: "Agadir",
    address: "Quartier Talborjt",
    surface: 80,
    bedrooms: 2,
    bathrooms: 1,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p18.jpg"],
    features: ["Orientation plein sud", "Cuisine américaine", "Proche commerces"],
    description: "Bel appartement ensoleillé, idéalement situé près de la nouvelle marina d'Agadir."
  },
  {
    id: 19,
    title: "Terrain Constructible Vue Mer",
    category: "Terrain",
    type: "A Vendre",
    price: 2200000,
    city: "Essaouira",
    address: "Route de Safi, Km 5",
    surface: 1200,
    bedrooms: 0,
    bathrooms: 0,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p19.jpg"],
    features: ["Titre foncier", "Viabilisé", "Autorisation de construire"],
    description: "Magnifique parcelle offrant une vue dégagée, prête pour la construction de votre villa de rêve."
  },
  {
    id: 20,
    title: "Studio Standing Marina",
    category: "Studio",
    type: "A Vendre",
    price: 980000,
    city: "Tanger",
    address: "Tanger City Center, Marina",
    surface: 42,
    bedrooms: 1,
    bathrooms: 1,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p20.jpg"],
    features: ["Vue port", "Finition marbre", "Parking sous-sol"],
    description: "Investissement locatif idéal. Studio luxueux au cœur du quartier des affaires et des loisirs de Tanger."
  },
  {
    id: 21,
    title: "Duplex avec Rooftop Privé",
    category: "Appartement",
    type: "A Vendre",
    price: 4200000,
    city: "Rabat",
    address: "Hassan, Centre-Ville",
    surface: 150,
    bedrooms: 3,
    bathrooms: 2,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p21.jpg"],
    features: ["Cheminée", "Terrasse aménagée", "Vue Tour Hassan"],
    description: "Appartement duplex unique, alliant le charme de l'ancien à des prestations modernes."
  },
  {
    id: 22,
    title: "Ferme Rénovée avec Verger",
    category: "Maison",
    type: "A Vendre",
    price: 5500000,
    city: "Meknès",
    address: "Route d'Ifrane, Km 12",
    surface: 350,
    bedrooms: 5,
    bathrooms: 3,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p22.jpg"],
    features: ["Oliveraie", "Puits", "Dépendances"],
    description: "Propriété de caractère sur un domaine de 2 hectares, offrant calme et sérénité absolue."
  },
  {
    id: 23,
    title: "Boutique Emplacement Premium",
    category: "Espace Commercial",
    type: "A Louer",
    price: 35000,
    city: "Marrakech",
    address: "Place Jemaa el-Fna",
    surface: 60,
    bedrooms: 0,
    bathrooms: 1,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p23.jpg"],
    features: ["Fort trafic", "Rénové", "Toutes activités"],
    description: "Emplacement commercial exceptionnel bénéficiant d'un flux piétonnier touristique inégalé."
  },
  {
    id: 24,
    title: "Villa Moderne Quartier Souissi",
    category: "Villa",
    type: "A Vendre",
    price: 9500000,
    city: "Rabat",
    address: "Souissi, Ambassades",
    surface: 320,
    bedrooms: 5,
    bathrooms: 4,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p24.jpg"],
    features: ["Quartier diplomatique", "Piscine", "Finitions bois précieux"],
    description: "Somptueuse villa neuve proposant des matériaux nobles, située dans un des quartiers les plus exclusifs du royaume."
  },

  // ──── NOUVELLES ANNONCES ────

  {
    id: 25,
    title: "Appartement Cosy 2 Pièces",
    category: "Appartement",
    type: "A Louer",
    price: 5500,
    city: "Casablanca",
    address: "Mâarif, Rue Abou Bakr Seddiq",
    surface: 55,
    bedrooms: 1,
    bathrooms: 1,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p25.jpg"],
    features: ["Cuisine équipée", "Balcon", "Gardiennage"],
    description: "Appartement lumineux au cœur du quartier Mâarif, idéal pour jeune professionnel. Très bien entretenu, proche de toutes commodités."
  },
  {
    id: 26,
    title: "Maison Individuelle avec Garage",
    category: "Maison",
    type: "A Vendre",
    price: 2200000,
    city: "Casablanca",
    address: "Sidi Bernoussi",
    surface: 160,
    bedrooms: 4,
    bathrooms: 2,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p26.jpg"],
    features: ["Garage 2 voitures", "Jardin", "Cave", "Système alarme"],
    description: "Belle maison sur 3 niveaux avec un grand garage et un patio intérieur agréable. Quartier calme, proche école et commerces."
  },
  {
    id: 27,
    title: "Appartement Familial 4 Chambres",
    category: "Appartement",
    type: "A Vendre",
    price: 1750000,
    city: "Fès",
    address: "Narjiss, Route de Sefrou",
    surface: 110,
    bedrooms: 4,
    bathrooms: 2,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p27.jpg"],
    features: ["Double salon", "Grande cuisine", "Débarras", "Balcons"],
    description: "Spacieux appartement familial dans une résidence récente et sécurisée. Idéal pour une grande famille cherchant du volume et du confort."
  },
  {
    id: 28,
    title: "Studio Neuf Pied à Terre",
    category: "Studio",
    type: "A Vendre",
    price: 550000,
    city: "Agadir",
    address: "Résidence Igoudar, Centre Ville",
    surface: 30,
    bedrooms: 1,
    bathrooms: 1,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p28.jpg"],
    features: ["Neuf", "Ascenseur", "Résidence sécurisée", "Proche plage"],
    description: "Studio idéal pour investissement locatif ou pied-à-terre. Livraison immédiate, à 5 minutes de la plage d'Agadir."
  },
  {
    id: 29,
    title: "Terrain Industriel Viabilisé",
    category: "Terrain",
    type: "A Vendre",
    price: 3800000,
    city: "Casablanca",
    address: "Zone Industrielle Sidi Bernoussi",
    surface: 2500,
    bedrooms: 0,
    bathrooms: 0,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p29.jpg"],
    features: ["Titre foncier", "Raccordement électrique", "Voies d'accès larges", "Clôturé"],
    description: "Grand terrain industriel dans une zone en plein développement. Autorisation de construire disponible. Accès poids lourds."
  },
  {
    id: 30,
    title: "Garage Commercial Stratégique",
    category: "Garage",
    type: "A Louer",
    price: 8000,
    city: "Casablanca",
    address: "Ain Chock, Av. des FAR",
    surface: 120,
    bedrooms: 0,
    bathrooms: 1,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p30.jpg"],
    features: ["Grand rideau métallique", "Fosse mécanique", "Local de stockage", "Accès facile"],
    description: "Garage spacieux idéal pour atelier mécanique, stockage ou activité artisanale. Emplacement premium avec forte visibilité."
  },
  {
    id: 31,
    title: "Appartement Neuf Livraison Clé en Main",
    category: "Appartement",
    type: "A Vendre",
    price: 920000,
    city: "Tanger",
    address: "Résidence Andaloussia, Grand Socco",
    surface: 72,
    bedrooms: 2,
    bathrooms: 1,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p31.jpg"],
    features: ["Neuf", "Parquet", "Cuisine américaine équipée", "Ascenseur"],
    description: "Appartement neuf entièrement terminé, finitions contemporaines, dans une résidence moderne à proximité du centre historique de Tanger."
  },
  {
    id: 32,
    title: "Terrain à Bâtir en Zone Résidentielle",
    category: "Terrain",
    type: "A Vendre",
    price: 1100000,
    city: "Marrakech",
    address: "Route de Casablanca, Km 8",
    surface: 400,
    bedrooms: 0,
    bathrooms: 0,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p32.jpg"],
    features: ["Titre foncier pur", "Eau et électricité en bordure", "Zone villa R+1"],
    description: "Terrain rectangulaire de 400 m² avec plan topographique. Idéal pour construire une villa individuelle ou deux maisons mitoyennes."
  },
  {
    id: 33,
    title: "Maison de Ville avec Terrasse",
    category: "Maison",
    type: "A Louer",
    price: 14000,
    city: "Rabat",
    address: "Hassan II, Quartier des Orangers",
    surface: 180,
    bedrooms: 4,
    bathrooms: 3,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p33.jpg"],
    features: ["Grande terrasse", "Cheminée", "Garage privé", "Jardin potager"],
    description: "Charmante maison de ville meublée sur 3 niveaux avec terrasse-rooftop offrant une vue sur les toits de la médina. Location annuelle ou saisonnière."
  },
  {
    id: 34,
    title: "Showroom Automobile 450 m²",
    category: "Espace Commercial",
    type: "A Louer",
    price: 60000,
    city: "Casablanca",
    address: "Bd Ziraoui, Gauthier",
    surface: 450,
    bedrooms: 0,
    bathrooms: 2,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p34.jpg"],
    features: ["Hauteur sous plafond 5m", "Grandes baies vitrées", "Bureau direction", "Parking client 20 places"],
    description: "Espace commercial exceptionnel avec grande façade vitrée, idéal pour showroom, salle d'exposition ou grande enseigne de retail."
  },
  {
    id: 35,
    title: "Appartement RDC avec Jardin Privatif",
    category: "Appartement",
    type: "A Vendre",
    price: 1850000,
    city: "Marrakech",
    address: "Résidence Les Jasmin, Guéliz",
    surface: 95,
    bedrooms: 2,
    bathrooms: 2,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p35.jpg"],
    features: ["Jardin privatif 80 m²", "Rez-de-chaussée", "Piscine commune", "Gardien 24h"],
    description: "Appartement en rez-de-chaussée avec accès direct sur un jardin privatif ombragé. Résidence calme avec piscine et espace de jeux."
  },
  {
    id: 36,
    title: "Maison Construite sur Mesure",
    category: "Maison",
    type: "A Vendre",
    price: 4100000,
    city: "Agadir",
    address: "Tilila, Route de l'Aéroport",
    surface: 250,
    bedrooms: 5,
    bathrooms: 4,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p36.jpg"],
    features: ["Construction récente", "Domotique", "Panneau solaires", "Espace SPA"],
    description: "Somptueuse maison construite sur mesure en 2023, alliant architecture bioclimatique et équipements technologiques de dernière génération."
  },
  {
    id: 37,
    title: "Bureau Clé en Main à Louer",
    category: "Bureau",
    type: "A Louer",
    price: 18000,
    city: "Casablanca",
    address: "Twin Center, Bd Zerktouni",
    surface: 100,
    bedrooms: 0,
    bathrooms: 1,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p37.jpg"],
    features: ["Mobilier inclus", "Internet 1 Gbps", "Salle de réunion", "Sécurité 24h"],
    description: "Bureau meublé et connecté dans la célèbre tour Twin Center. Disponible immédiatement. Prestations hôtelières en option."
  },
  {
    id: 38,
    title: "Terrain Agricole Grande Surface",
    category: "Terrain",
    type: "A Vendre",
    price: 4500000,
    city: "Meknès",
    address: "Douar Sidi Baba, Plaine du Saïs",
    surface: 10000,
    bedrooms: 0,
    bathrooms: 0,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p38.jpg"],
    features: ["1 hectare", "Source d'eau", "Puits", "Oliviers centenaires"],
    description: "Magnifique domaine agricole sur la plaine du Saïs. Sol fertile, idéal pour culture d'oliviers, arboriculture ou projet agro-touristique."
  },
  {
    id: 39,
    title: "Studio Vue Mer – Location Saisonnière",
    category: "Studio",
    type: "A Louer",
    price: 1500,
    city: "Essaouira",
    address: "Bab Doukkala, Médina",
    surface: 28,
    bedrooms: 1,
    bathrooms: 1,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p39.jpg"],
    features: ["Vue mer imprenable", "Décoré avec goût", "Wifi haut débit", "Linge de maison inclus"],
    description: "Charmant studio bohème dans la médina d'Essaouira avec vue sur l'Atlantique. Location au mois, idéal pour créatifs et voyageurs."
  },
  {
    id: 40,
    title: "Garage + Dépôt 300 m²",
    category: "Garage",
    type: "A Vendre",
    price: 1900000,
    city: "Casablanca",
    address: "Derb Sultan",
    surface: 300,
    bedrooms: 0,
    bathrooms: 1,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p40.jpg"],
    features: ["Double hauteur", "Portail motorisé", "Mezzanine", "Titre foncier"],
    description: "Grand garage avec dépôt sur deux niveaux. Idéal pour entreprise de transport, stock marchandise ou activité de distribution."
  },
  {
    id: 41,
    title: "Appartement Refait à Neuf",
    category: "Appartement",
    type: "A Louer",
    price: 9500,
    city: "Rabat",
    address: "Ocean, Bd de l'Atlantique",
    surface: 80,
    bedrooms: 2,
    bathrooms: 1,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p41.jpg"],
    features: ["Rénovation complète 2025", "Parquet chêne", "Climatisation réversible", "Cave"],
    description: "Appartement entièrement rénové avec des matériaux de qualité. Vue dégagée depuis les deux balcons. Disponible de suite."
  },
  {
    id: 42,
    title: "Villa Tropicale avec Jardin Exotique",
    category: "Villa",
    type: "A Louer",
    price: 35000,
    city: "Agadir",
    address: "Cité Founty, Bord de Mer",
    surface: 220,
    bedrooms: 4,
    bathrooms: 3,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p42.jpg"],
    features: ["Jardin tropical 300 m²", "Piscine chauffée", "Barbecue", "Personnel disponible"],
    description: "Villa de villégiature avec jardin planté de palmiers et bougainvilliers. Cadre paradisiaque à 200m de l'océan. Location mensuelle ou saisonnière."
  },
  {
    id: 43,
    title: "Terrain Constructible Vue Panoramique",
    category: "Terrain",
    type: "A Vendre",
    price: 680000,
    city: "Chefchaouen",
    address: "Route de Tetouan, Km 3",
    surface: 800,
    bedrooms: 0,
    bathrooms: 0,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p43.jpg"],
    features: ["Vue panoramique", "Accès piste", "Urbanisé", "Calme absolu"],
    description: "Terrain exceptionnel surplombant la ville bleue de Chefchaouen. Vue panoramique sur le Rif. Idéal pour éco-lodge ou maison de montagne."
  },
  {
    id: 44,
    title: "Appartement Pied-à-Terre Prestige",
    category: "Appartement",
    type: "A Vendre",
    price: 3300000,
    city: "Casablanca",
    address: "Triangle d'Or, Quartier Bourgogne",
    surface: 140,
    bedrooms: 3,
    bathrooms: 2,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p44.jpg"],
    features: ["Balcon panoramique", "Cave + parking", "Concierge", "Ascenseur privatif"],
    description: "Appartement de prestige dans l'un des immeubles les plus emblématiques de Casablanca. Finitions marbre et menuiseries laquées."
  },
  {
    id: 45,
    title: "Maison Rurale Authentique",
    category: "Maison",
    type: "A Vendre",
    price: 980000,
    city: "Essaouira",
    address: "Douar Tidzi, Route de Marrakech",
    surface: 130,
    bedrooms: 3,
    bathrooms: 1,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p45.jpg"],
    features: ["Pierre et bois naturel", "Citerne d'eau", "Terrain agricole 1000 m²", "Annexe indépendante"],
    description: "Propriété rurale pleine de charme avec matériaux traditionnels. Idéale pour projet de gîte, retraite ou résidence secondaire écologique."
  },
  {
    id: 46,
    title: "Local Commercial Prêt à l'Emploi",
    category: "Espace Commercial",
    type: "A Vendre",
    price: 1400000,
    city: "Kénitra",
    address: "Av. Mohamed V, Centre Ville",
    surface: 80,
    bedrooms: 0,
    bathrooms: 1,
    agentId: 3,
    images: [import.meta.env.BASE_URL + "images/properties/p46.jpg"],
    features: ["Vitrine 6m", "Réserve 20 m²", "Climatisé", "Alarme installée"],
    description: "Local en angle avec double vitrine donnant sur les deux axes principaux. Quartier en pleine effervescence commerciale. Toutes activités autorisées."
  },
  {
    id: 47,
    title: "Appartement Vue Atlantique Haut Étage",
    category: "Appartement",
    type: "A Vendre",
    price: 2100000,
    city: "Agadir",
    address: "Marina d'Agadir, Tour Résidentielle",
    surface: 85,
    bedrooms: 2,
    bathrooms: 2,
    agentId: 1,
    images: [import.meta.env.BASE_URL + "images/properties/p47.jpg"],
    features: ["Vue mer à 180°", "Piscine sur le toit", "Concierge", "Parking sécurisé"],
    description: "Appartement au 14ème étage avec une vue spectaculaire sur l'Atlantique et la marina. Résidence avec piscine sur toit-terrasse et salle de sport."
  },
  {
    id: 48,
    title: "Maison Mitoyenne Quartier Résidentiel",
    category: "Maison",
    type: "A Vendre",
    price: 1250000,
    city: "Kénitra",
    address: "Quartier Bir Rami",
    surface: 120,
    bedrooms: 3,
    bathrooms: 2,
    agentId: 2,
    images: [import.meta.env.BASE_URL + "images/properties/p48.jpg"],
    features: ["Jardin", "Garage", "Cuisine équipée", "Volets roulants"],
    description: "Maison propre et bien entretenue dans un quartier résidentiel apprécié. Parfaite pour une famille souhaitant s'installer dans un environnement tranquille."
  }
];

export const properties: Property[] = rawProperties.map(enrichProperty);

export interface ClientRequest {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  propertyId: number | null;
  propertyTitle: string;
  date: string;
  status: "En attente" | "Répondu";
  message: string;
  type: "Devis" | "Visite" | "Information";
}

export const initialClientRequests: ClientRequest[] = [
  {
    id: "REQ-001",
    clientName: "Mohammed Alaoui",
    clientEmail: "m.alaoui@email.com",
    clientPhone: "+212 6 12 34 56 78",
    propertyId: 1,
    propertyTitle: "Appartement Haut Standing à Gauthier",
    date: "2026-08-04T10:30:00Z",
    status: "En attente",
    message: "Bonjour, je souhaiterais visiter cet appartement ce weekend si possible.",
    type: "Visite"
  },
  {
    id: "REQ-002",
    clientName: "Sarah Benali",
    clientEmail: "sarah.b@email.com",
    clientPhone: "+212 6 98 76 54 32",
    propertyId: 3,
    propertyTitle: "Villa Moderne avec Piscine",
    date: "2026-08-03T15:45:00Z",
    status: "Répondu",
    message: "Pouvez-vous m'envoyer plus de détails concernant les charges de copropriété pour cette villa ?",
    type: "Information"
  },
  {
    id: "REQ-003",
    clientName: "Karim Idrissi",
    clientEmail: "k.idrissi@email.com",
    clientPhone: "+212 6 11 22 33 44",
    propertyId: null,
    propertyTitle: "Demande générale",
    date: "2026-08-05T09:15:00Z",
    status: "En attente",
    message: "Je cherche un bien commercial au centre ville de Casablanca. Budget environ 5M DH.",
    type: "Devis"
  },
  {
    id: "REQ-004",
    clientName: "Nadia Tazi",
    clientEmail: "n.tazi@email.com",
    clientPhone: "+212 6 55 44 33 22",
    propertyId: 5,
    propertyTitle: "Studio Moderne Centre-Ville",
    date: "2026-08-01T14:20:00Z",
    status: "Répondu",
    message: "Le studio est-il toujours disponible à la location pour le mois prochain ?",
    type: "Information"
  }
];

export const financialData = {
  daily: [
    { date: "Lun", revenus: 12500, transactions: 2 },
    { date: "Mar", revenus: 28000, transactions: 4 },
    { date: "Mer", revenus: 8500, transactions: 1 },
    { date: "Jeu", revenus: 45000, transactions: 5 },
    { date: "Ven", revenus: 32000, transactions: 3 },
    { date: "Sam", revenus: 55000, transactions: 7 },
    { date: "Dim", revenus: 18000, transactions: 2 },
  ],
  weekly: [
    { date: "Sem 1", revenus: 125000, transactions: 15 },
    { date: "Sem 2", revenus: 180000, transactions: 22 },
    { date: "Sem 3", revenus: 145000, transactions: 18 },
    { date: "Sem 4", revenus: 210000, transactions: 25 },
  ],
  monthly: [
    { date: "Jan", revenus: 450000, transactions: 45 },
    { date: "Fév", revenus: 520000, transactions: 52 },
    { date: "Mar", revenus: 480000, transactions: 48 },
    { date: "Avr", revenus: 610000, transactions: 65 },
    { date: "Mai", revenus: 590000, transactions: 58 },
    { date: "Juin", revenus: 720000, transactions: 75 },
    { date: "Juil", revenus: 850000, transactions: 90 },
    { date: "Août", revenus: 680000, transactions: 70 },
    { date: "Sep", revenus: 710000, transactions: 72 },
    { date: "Oct", revenus: 550000, transactions: 55 },
    { date: "Nov", revenus: 490000, transactions: 50 },
    { date: "Déc", revenus: 920000, transactions: 95 },
  ]
};
