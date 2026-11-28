import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Tooltip, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { ArrowRight, Compass, Route } from 'lucide-react';
import './StateMap.css';

// Custom City Marker Icon for State Map
const createCityPinIcon = (cityName, isFeatured = false) => {
  return L.divIcon({
    className: 'state-city-marker-wrapper',
    html: `
      <div class="state-city-pin ${isFeatured ? 'featured-pin' : ''}">
        <div class="city-pin-core"></div>
        <span class="city-pin-pulse"></span>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -16]
  });
};

// Map auto-bounds and sizing controller
function StateBoundsController({ center, cities }) {
  const map = useMap();

  useEffect(() => {
    // Invalidate size once DOM layout completes
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);

    const validCityCoords = (cities || [])
      .map((c) => {
        const lat = c.coordinates?.latitude ?? c.coordinates?.[1];
        const lng = c.coordinates?.longitude ?? c.coordinates?.[0];
        return lat && lng ? [lat, lng] : null;
      })
      .filter(Boolean);

    if (validCityCoords.length > 1) {
      const bounds = L.latLngBounds(validCityCoords);
      map.fitBounds(bounds, { padding: [55, 55], maxZoom: 10 });
    } else if (center && center[0] && center[1]) {
      map.setView(center, 7);
    }

    return () => clearTimeout(timer);
  }, [center, cities, map]);

  return null;
}

const StateMap = ({ stateData }) => {
  const navigate = useNavigate();

  if (!stateData) return null;

  // Safe coordinates with sensible India fallbacks
  const lat = stateData.coordinates?.latitude || 22.8;
  const lng = stateData.coordinates?.longitude || 80.5;
  const cities = stateData.cities || [];

  // Build scenic connection route positions across cities
  const cityPositions = cities
    .map((c) => {
      const cLat = c.coordinates?.latitude ?? c.coordinates?.[1];
      const cLng = c.coordinates?.longitude ?? c.coordinates?.[0];
      return cLat && cLng ? [cLat, cLng] : null;
    })
    .filter(Boolean);

  return (
    <div className="state-map-wrapper">
      {/* Route Badge when circuit route connects cities */}
      {cityPositions.length > 1 && (
        <div className="state-circuit-badge">
          <Route size={13} />
          <span>Regional Circuit Route ({cityPositions.length} hubs)</span>
        </div>
      )}

      <MapContainer
        key={stateData.slug || 'state-map'}
        center={[lat, lng]}
        zoom={7}
        minZoom={5}
        maxZoom={12}
        scrollWheelZoom={true}
        className="state-leaflet-map"
      >
        <TileLayer
          attribution='&copy; Esri &copy; OpenStreetMap contributors'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
          maxZoom={14}
        />

        {/* Viewport controller */}
        <StateBoundsController center={[lat, lng]} cities={cities} />

        {/* Scenic Regional Circuit Line */}
        {cityPositions.length > 1 && (
          <Polyline
            positions={cityPositions}
            pathOptions={{
              color: '#FFBE0B',
              weight: 4,
              opacity: 0.9,
              dashArray: '8, 8',
              lineCap: 'round',
              lineJoin: 'round'
            }}
          />
        )}

        {/* City Markers */}
        {cities.map((city) => {
          const cityLat = city.coordinates?.latitude ?? city.coordinates?.[1];
          const cityLng = city.coordinates?.longitude ?? city.coordinates?.[0];

          if (!cityLat || !cityLng) return null;

          return (
            <Marker
              key={city._id || city.slug}
              position={[cityLat, cityLng]}
              icon={createCityPinIcon(city.name, city.isFeatured)}
              eventHandlers={{
                click: () => navigate(`/city/${city.slug}`)
              }}
            >
              <Tooltip direction="top" offset={[0, -12]} opacity={0.96} permanent={false}>
                <div className="city-tooltip-content">
                  <strong>{city.name}</strong>
                  <span>{city.tagline || 'Click to explore places'}</span>
                </div>
              </Tooltip>

              <Popup className="state-city-popup">
                <div className="state-city-popup-card">
                  {city.heroImage && (
                    <img
                      src={city.heroImage}
                      alt={city.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80';
                      }}
                    />
                  )}
                  <div className="popup-card-info">
                    <h4>{city.name}</h4>
                    <p>{city.tagline}</p>
                    <button
                      className="btn-primary popup-enter-btn"
                      onClick={() => navigate(`/city/${city.slug}`)}
                    >
                      <span>Explore City Destinations</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default StateMap;
