import { createContext } from 'react'

export type OutfitId = 'indigo' | 'maple' | 'moon'

export type Outfit = {
  id: OutfitId
  name: string
  // The XP that unlocks it.
  xp: number
  robe: string
  trousers: string
  sash: string
  scarf: string
  scarfShade: string
  hat: string
  hatShade: string
  sheath: string
}

export const outfits: Outfit[] = [
  {
    id: 'indigo', name: "Traveler's indigo", xp: 0,
    robe: '#273057', trousers: '#39415f', sash: '#e6b84f', scarf: '#c23b46', scarfShade: '#8f2632',
    hat: '#cfa35c', hatShade: '#a97e3f', sheath: '#8f2632',
  },
  {
    id: 'maple', name: 'Autumn maple', xp: 50,
    robe: '#a8322d', trousers: '#4a2a33', sash: '#f0b63f', scarf: '#2f7d6b', scarfShade: '#1f574b',
    hat: '#8a5a34', hatShade: '#63401f', sheath: '#2b2433',
  },
  {
    id: 'moon', name: 'Moonlit silver', xp: 100,
    robe: '#dfe5f2', trousers: '#7d8bb5', sash: '#5b4a9c', scarf: '#6fb7e8', scarfShade: '#3f7fae',
    hat: '#3b3f6b', hatShade: '#272a4c', sheath: '#f3cf74',
  },
]

export function outfitById(id: OutfitId): Outfit {
  return outfits.find((outfit) => outfit.id === id) ?? outfits[0]
}

// What the samurai is wearing, wherever he's drawn.
export const OutfitContext = createContext<OutfitId>('indigo')
