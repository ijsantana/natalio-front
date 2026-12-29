export interface Trip {
  id: number
  name: string
  region: string
  /** YYYY-MM-DD */
  date: string
  lat: number
  lng: number
  image: string | null
  description: string | null
  userId: number | null
  createdAt: string
}

export interface CreateTripBody {
  name: string
  region: string
  date: string
  lat: number
  lng: number
  description: string
  image: File | null
}

/** Lugar encontrado por el buscador. */
export interface PlaceSuggestion {
  id: string
  name: string
  region: string
  /** Contexto extra para distinguir lugares con el mismo nombre. */
  detail: string
  lat: number
  lng: number
}
