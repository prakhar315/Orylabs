import { ArrowUpRight, MapPin, Phone, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { labLocations } from '../data/locations'
import './LocationDirectory.css'

function LocationDirectory() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(labLocations[0].id)
  const matchingLocations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return labLocations

    return labLocations.filter((location) =>
      [
        location.name,
        location.address,
        location.coordinates
          ? `${location.coordinates.latitude}, ${location.coordinates.longitude}`
          : undefined,
      ]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(normalizedQuery)),
    )
  }, [query])
  const selectedLocation =
    matchingLocations.find((location) => location.id === selectedId) ??
    matchingLocations[0]

  const mapUrl = selectedLocation
    ? `https://maps.google.com/maps?q=${encodeURIComponent(selectedLocation.mapQuery)}&output=embed`
    : undefined

  return (
    <section
      className="location-directory"
      id="our-locations"
      aria-labelledby="location-directory-heading"
    >
      <div className="location-directory-inner">
        <header className="location-directory-heading">
          <div>
            <p className="location-eyebrow">Find a Lab</p>
            <h2 id="location-directory-heading">Our Locations</h2>
          </div>
          <p>
            Select a supplied map pin to preview it and open directions. Branch
            names and details are shown only where available.
          </p>
        </header>

        <div className="location-verification-note" role="note">
          Several supplied pins have not been confirmed as Ory Path Labs
          branches. Please verify with the laboratory before visiting.
        </div>

        <div className="location-directory-layout">
          <div className="location-list-panel">
            <label className="location-search">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Search locations</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, address or coordinates"
              />
            </label>

            {matchingLocations.length > 0 ? (
              <ul className="location-list">
                {matchingLocations.map((location) => (
                  <li className="location-list-item" key={location.id}>
                    <button
                      type="button"
                      className={`location-entry${selectedLocation?.id === location.id ? ' is-selected' : ''}`}
                      aria-pressed={selectedLocation?.id === location.id}
                      onClick={() => setSelectedId(location.id)}
                    >
                      <span className="location-pin-index" aria-hidden="true">
                        {location.id.slice(-2)}
                      </span>
                      <span className="location-entry-copy">
                        <span className="location-entry-name">{location.name}</span>
                        <span className="location-entry-address">
                          {location.address ??
                            (location.coordinates
                              ? `${location.coordinates.latitude.toFixed(6)}, ${location.coordinates.longitude.toFixed(6)}`
                              : 'Address and exact coordinates not supplied')}
                        </span>
                        <span
                          className={`location-verification${location.verification === 'confirmed' ? ' is-confirmed' : ''}`}
                        >
                          {location.verification === 'confirmed'
                            ? 'Address verified from existing contact details'
                            : 'Map pin supplied · branch affiliation unverified'}
                        </span>
                      </span>
                      <MapPin size={18} aria-hidden="true" />
                    </button>
                    <div className="location-entry-actions">
                      <a
                        href={location.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get Directions
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                      {location.phone && (
                        <a href={`tel:${location.phone}`}>
                          <Phone size={14} aria-hidden="true" />
                          Call {location.phone}
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="location-empty">No supplied locations match your search.</p>
            )}
          </div>

          <div className="location-map-panel">
            {selectedLocation && mapUrl ? (
              <>
                <iframe
                  title={`Map for ${selectedLocation.name}`}
                  src={mapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="location-map-caption">
                  <div>
                    <p className="location-map-name">{selectedLocation.name}</p>
                    {selectedLocation.coordinates && (
                      <p className="location-map-coordinates">
                        {selectedLocation.coordinates.latitude.toFixed(6)},{' '}
                        {selectedLocation.coordinates.longitude.toFixed(6)}
                      </p>
                    )}
                  </div>
                  <a
                    className="location-directions"
                    href={selectedLocation.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Directions <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
                {selectedLocation.phone && (
                  <a
                    className="location-call"
                    href={`tel:${selectedLocation.phone}`}
                  >
                    <Phone size={16} aria-hidden="true" />
                    Call {selectedLocation.phone}
                  </a>
                )}
              </>
            ) : (
              <p className="location-empty">
                Choose a supplied location to preview its map.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LocationDirectory
