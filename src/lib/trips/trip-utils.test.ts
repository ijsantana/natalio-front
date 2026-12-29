import { describe, expect, it } from 'vitest'
import {
  canDeleteTrip,
  createTripFormSchema,
  tripLabel,
  formatTripDate,
  googleMapsUrl,
  toPlaceSuggestions,
  type PhotonResponse,
} from './trip-utils'

type Props = NonNullable<PhotonResponse['features']>[number]['properties']
const feature = (properties: Props, coordinates: [number, number] = [10, 20]) => ({
  properties,
  geometry: { coordinates },
})

describe('toPlaceSuggestions', () => {
  it('usa el país en español y la provincia en Argentina', () => {
    const result = toPlaceSuggestions({
      features: [
        feature({ osm_id: 1, name: 'Split', country: 'Hrvatska', countrycode: 'HR' }, [16, 43]),
        feature({ osm_id: 2, name: 'Split', country: 'Hrvatska', countrycode: 'HR' }),
        feature({
          osm_id: 3,
          name: 'Pinamar',
          state: 'Buenos Aires',
          country: 'Argentina',
          countrycode: 'AR',
        }),
        feature({ countrycode: 'AR' }),
      ],
    })
    expect(result).toHaveLength(2)
    expect(result[0]).toMatchObject({ name: 'Split', region: 'Croacia', lat: 43, lng: 16 })
    expect(result[1]).toMatchObject({
      region: 'Buenos Aires',
      detail: 'Buenos Aires, Argentina',
    })
  })

  it('tolera respuestas vacías', () => {
    expect(toPlaceSuggestions({})).toEqual([])
  })
})

describe('trip utils', () => {
  it('formatea la fecha sin correr el día', () => {
    expect(formatTripDate('2025-07-01')).toBe('1 de julio de 2025')
  })

  it('arma el enlace a Google Maps', () => {
    expect(googleMapsUrl(-37.1, -56.8)).toBe(
      'https://www.google.com/maps/search/?api=1&query=-37.1,-56.8',
    )
  })

  it('valida el formulario', () => {
    const valid = { name: 'Split', region: 'Croacia', date: '2025-07-10', description: '' }
    expect(createTripFormSchema.safeParse(valid).success).toBe(true)
    expect(createTripFormSchema.safeParse({ ...valid, date: '' }).success).toBe(false)
    expect(createTripFormSchema.safeParse({ ...valid, name: ' ' }).success).toBe(false)
  })
})

describe('tripLabel y canDeleteTrip', () => {
  it('arma el nombre visible', () => {
    expect(tripLabel({ name: 'Split', region: 'Croacia' })).toBe('Split - Croacia')
  })

  it('solo el dueño o un admin pueden eliminar', () => {
    expect(canDeleteTrip({ userId: 1 }, 1, false)).toBe(true)
    expect(canDeleteTrip({ userId: 1 }, 2, false)).toBe(false)
    expect(canDeleteTrip({ userId: null }, undefined, false)).toBe(false)
    expect(canDeleteTrip({ userId: null }, 2, true)).toBe(true)
  })
})
