import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Clock, MapPin, Navigation, Layers } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import './RouteMap.css';


// Numbered Sequence Pin Marker Generator
const createNumberedPin = (sequenceNum, isFirst = false, isLast = false) => {
  let bgColor = '#FFBE0B'; // Terracotta default
  if (isFirst) bgColor = '#2a5a44'; // Emerald for start
  if (isLast) bgColor = '#161920'; // Charcoal for end

  const html = `
    <div class="route-seq-pin" style="--pin-bg: ${bgColor};">
      <div class="route-pin-badge">
        <span>${sequenceNum}</span>
      </div>
      <div class="route-pin-tail"></div>
    </div>
  `;

  return L.divIcon({
    className: 'route-pin-wrapper',
    html: html,
    iconSize: [36, 44],
    iconAnchor: [18, 44],
    popupAnchor: [0, -46]
  });
};

// Map auto-fit controller to zoom/pan to all route stops
function RouteBoundsController({ destinations, polylineCoordinates }) {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();

    if (polylineCoordinates && polylineCoordinates.length > 1) {
      const bounds = L.latLngBounds(polylineCoordinates);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    } else if (destinations && destinations.length > 0) {
      const points = destinations
        .map((d) => {
          const coords = d.location?.coordinates || d.coordinates;
          return coords ? [coords[1], coords[0]] : null;
        })
        .filter(Boolean);

      if (points.length > 0) {
        const bounds = L.latLngBounds(points);
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
      }
    }
  }, [destinations, polylineCoordinates, map]);

  return null;
}

const RouteMap = ({
  destinations = [],
  polylineCoordinates = [],
  isRoadDistance = false,
  travelMode = 'driving'
}) => {
  const defaultCenter = [22.8, 80.5]; // Central India default
  const [roadCoordinates, setRoadCoordinates] = useState([]);
  const [activeLayer, setActiveLayer] = useState('osm');
  const displayedCoordinates = roadCoordinates.length ? roadCoordinates : polylineCoordinates;

  // Fetch real road route from OSRM when destinations change
  useEffect(() => {
    if (!destinations || destinations.length < 2) {
      setRoadCoordinates([]);
      return;
    }
    const coordPairs = destinations
      .map((d) => {
        const coords = d.location?.coordinates || d.coordinates;
        return coords ? `${coords[0]},${coords[1]}` : null; // lng,lat order for OSRM
      })
      .filter(Boolean);
    if (coordPairs.length < 2) {
      setRoadCoordinates([]);
      return;
    }
    const url = `https://router.project-osrm.org/route/v1/${travelMode}/${coordPairs.join(';')}?overview=full&geometries=geojson`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.code === 'Ok' && data.routes && data.routes[0]) {
          const geo = data.routes[0].geometry.coordinates; // [lng, lat]
          const latLng = geo.map(([lng, lat]) => [lat, lng]);
          setRoadCoordinates(latLng);
        } else {
          console.warn('OSRM routing error', data);
          setRoadCoordinates([]);
        }
      })
      .catch((err) => {
        console.warn('OSRM fetch failed', err);
        setRoadCoordinates([]);
      });
  }, [destinations, travelMode]);
  const [layerDropdownOpen, setLayerDropdownOpen] = useState(false);

  const googleApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const TILE_CONFIGS = {
    osm: {
      name: 'OpenStreetMap',
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; OpenStreetMap contributors'
    },
    esriLight: {
      name: 'Light Canvas (Esri)',
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      attribution: '&copy; Esri &copy; OpenStreetMap'
    },
    esriSat: {
      name: 'Satellite (Esri)',
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: '&copy; Esri'
    },
    googleRoad: {
      name: 'Google Roadmap',
      url: googleApiKey
        ? `https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&key=${googleApiKey}`
        : 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
      attribution: '&copy; Google Maps'
    },
    googleSat: {
      name: 'Google Satellite',
      url: googleApiKey
        ? `https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&key=${googleApiKey}`
        : 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
      attribution: '&copy; Google Maps'
    }
  };

  const currentTile = TILE_CONFIGS[activeLayer] || TILE_CONFIGS.osm;

  return (
    <div className="route-map-container">
      {/* Basemap Switcher */}
      <div className="route-map-layer-selector">
        <button
          className="layer-toggle-btn"
          onClick={() => setLayerDropdownOpen(!layerDropdownOpen)}
        >
          <Layers size={14} />
          <span>{currentTile.name}</span>
        </button>

        {layerDropdownOpen && (
          <div className="layer-dropdown-menu">
            <span className="dropdown-title">Select Basemap</span>
            {Object.entries(TILE_CONFIGS).map(([key, cfg]) => (
              <button
                key={key}
                className={`layer-option-btn ${activeLayer === key ? 'active' : ''}`}
                onClick={() => {
                  setActiveLayer(key);
                  setLayerDropdownOpen(false);
                }}
              >
                <span>{cfg.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <MapContainer
        center={defaultCenter}
        zoom={13}
        scrollWheelZoom={true}
        className="route-leaflet-map" style={{ height: '580px', width: '100%' }}
      >
        <TileLayer
          key={activeLayer}
          attribution={currentTile.attribution}
          url={currentTile.url}
          maxZoom={19}
        />

        <RouteBoundsController
          destinations={destinations}
          polylineCoordinates={displayedCoordinates}
        />

        {/* Route Polyline */}
        {displayedCoordinates && displayedCoordinates.length > 1 && (
          <>
            <Polyline
              positions={displayedCoordinates}
              pathOptions={{
                color: '#161920',
                weight: 6,
                opacity: 0.25,
                lineCap: 'round',
                lineJoin: 'round'
              }}
            />
            <Polyline
              positions={displayedCoordinates}
              pathOptions={{
                color: travelMode === 'walking' ? '#2a5a44' : '#FFBE0B',
                weight: 4,
                opacity: 0.9,
                dashArray: isRoadDistance ? null : '8, 8',
                lineCap: 'round',
                lineJoin: 'round'
              }}
            />
          </>
        )}

        {/* Numbered Sequence Markers */}
        {destinations.map((dest, idx) => {
          const coords = dest.location?.coordinates || dest.coordinates;
          if (!coords) return null;
          const [lng, lat] = coords;
          const isFirst = idx === 0;
          const isLast = idx === destinations.length - 1 && destinations.length > 1;

          const icon = createNumberedPin(idx + 1, isFirst, isLast);

          return (
            <Marker key={dest._id || dest.id || idx} position={[lat, lng]} icon={icon}>
              <Popup className="route-stop-popup">
                <div className="route-stop-popup-card">
                  <img src={dest.heroImage} alt={dest.name} />
                  <div className="popup-body">
                    <span className="popup-stop-badge">Stop #{idx + 1}</span>
                    <h4 className="popup-title">{dest.name}</h4>
                    <p className="popup-specialty">{dest.specialty}</p>
                    {dest.recommendedDuration && (
                      <span className="popup-duration">
                        <Clock size={12} />
                        <span>Recommended visit: {dest.recommendedDuration} mins</span>
                      </span>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Route Badge Overlay */}
      <div className="route-map-badge">
        <Navigation size={14} />
        <span>
          {isRoadDistance
            ? `Real Road Route (${travelMode})`
            : `Geodesic Straight-Line Estimate (${travelMode})`}
        </span>
      </div>
    </div>
  );
};

export default RouteMap;
